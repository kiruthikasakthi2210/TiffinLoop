from datetime import datetime, time, timedelta
from zoneinfo import ZoneInfo

from django.conf import settings
from django.db import transaction
from django.db.models import Count, Sum
from django.utils import timezone

from kitchen.models import MenuItem
from .models import (
    CreditTransaction,
    MealCreditWallet,
    Order,
    Subscription,
    SubscriptionPlan,
)

IST = ZoneInfo("Asia/Kolkata")

VALID_STATUS_TRANSITIONS = {
    Order.Status.SCHEDULED: {Order.Status.PREPARING},
    Order.Status.PREPARING: {Order.Status.OUT_FOR_DELIVERY},
    Order.Status.OUT_FOR_DELIVERY: {Order.Status.DELIVERED},
}


class BusinessRuleError(Exception):
    """Raised when a domain/business rule is violated."""


def get_cutoff_datetime(delivery_date):
    """Return the cut-off datetime (previous evening at MEAL_CUTOFF_HOUR IST)."""
    prev_day = delivery_date - timedelta(days=1)
    cutoff_naive = datetime.combine(prev_day, time(hour=settings.MEAL_CUTOFF_HOUR, minute=0))
    return cutoff_naive.replace(tzinfo=IST)


@transaction.atomic
def get_wallet_balance(user):
    wallet, _ = MealCreditWallet.objects.get_or_create(user=user)
    return wallet.balance_paise


@transaction.atomic
def add_credits(user, amount_paise, reason, order=None):
    if amount_paise <= 0:
        raise BusinessRuleError("Credit amount must be positive.")
    wallet, _ = MealCreditWallet.objects.select_for_update().get_or_create(user=user)
    wallet.balance_paise += amount_paise
    wallet.save(update_fields=["balance_paise", "updated_at"])
    CreditTransaction.objects.create(
        wallet=wallet,
        order=order,
        tx_type=CreditTransaction.TxType.CREDIT,
        amount_paise=amount_paise,
        reason=reason,
    )
    return wallet.balance_paise


@transaction.atomic
def spend_credits(user, amount_paise, reason, order=None):
    if amount_paise <= 0:
        raise BusinessRuleError("Debit amount must be positive.")
    wallet, _ = MealCreditWallet.objects.select_for_update().get_or_create(user=user)
    if wallet.balance_paise < amount_paise:
        raise BusinessRuleError("Insufficient meal credit balance.")
    wallet.balance_paise -= amount_paise
    wallet.save(update_fields=["balance_paise", "updated_at"])
    CreditTransaction.objects.create(
        wallet=wallet,
        order=order,
        tx_type=CreditTransaction.TxType.DEBIT,
        amount_paise=amount_paise,
        reason=reason,
    )
    return wallet.balance_paise


@transaction.atomic
def pause_meal(customer, order_id):
    try:
        order = Order.objects.select_for_update().get(id=order_id, customer=customer)
    except Order.DoesNotExist:
        raise BusinessRuleError("Order not found.")

    if order.status != Order.Status.SCHEDULED:
        raise BusinessRuleError("Only scheduled orders can be paused/skipped.")

    cutoff_dt = get_cutoff_datetime(order.delivery_date)
    if timezone.now() >= cutoff_dt:
        raise BusinessRuleError("Cut-off time for pausing this meal has passed.")

    order.status = Order.Status.SKIPPED
    order.save(update_fields=["status", "updated_at"])

    new_balance = add_credits(
        user=customer,
        amount_paise=order.amount_paise,
        reason=f"MEAL_PAUSED_ORDER_{order.id}",
        order=order,
    )
    return order, new_balance


def get_chef_daily_summary(chef, target_date):
    qs = Order.objects.filter(
        chef=chef,
        delivery_date=target_date,
    ).exclude(
        status__in=[Order.Status.SKIPPED, Order.Status.CANCELLED],
    )

    by_diet = list(
        qs.values("menu_item__diet")
        .annotate(total_portions=Sum("quantity"), order_count=Count("id"))
        .order_by("menu_item__diet")
    )
    by_meal_type = list(
        qs.values("menu_item__meal_type")
        .annotate(total_portions=Sum("quantity"), order_count=Count("id"))
        .order_by("menu_item__meal_type")
    )
    return {
        "date": target_date,
        "by_diet": by_diet,
        "by_meal_type": by_meal_type,
    }


@transaction.atomic
def update_order_status(chef, order_id, new_status):
    try:
        order = Order.objects.select_for_update().get(id=order_id, chef=chef)
    except Order.DoesNotExist:
        raise BusinessRuleError("Order not found.")

    allowed = VALID_STATUS_TRANSITIONS.get(order.status, set())
    if new_status not in allowed:
        raise BusinessRuleError(
            f"Invalid status transition from {order.status} to {new_status}."
        )

    order.status = new_status
    order.save(update_fields=["status", "updated_at"])
    return order


def quote_checkout(customer, plan_id, use_credits=False):
    try:
        plan = SubscriptionPlan.objects.select_related("chef").get(
            id=plan_id,
            is_active=True,
        )
    except SubscriptionPlan.DoesNotExist:
        raise BusinessRuleError("Subscription plan not found or inactive.")

    total_paise = plan.price_paise
    credits_used_paise = 0

    if use_credits:
        balance = get_wallet_balance(customer)
        credits_used_paise = min(balance, total_paise)

    payable_paise = total_paise - credits_used_paise
    return {
        "plan": plan,
        "total_paise": total_paise,
        "credits_used_paise": credits_used_paise,
        "payable_paise": payable_paise,
    }


@transaction.atomic
def create_subscription_with_orders(customer, plan_id, menu_item_id, start_date, delivery_address):
    try:
        plan = SubscriptionPlan.objects.select_related("chef").get(
            id=plan_id,
            is_active=True,
        )
    except SubscriptionPlan.DoesNotExist:
        raise BusinessRuleError("Subscription plan not found or inactive.")

    try:
        menu_item = MenuItem.objects.get(
            id=menu_item_id,
            chef=plan.chef,
            is_active=True,
        )
    except MenuItem.DoesNotExist:
        raise BusinessRuleError("Menu item not found or does not belong to this chef.")

    end_date = start_date + timedelta(days=plan.duration_days - 1)
    subscription = Subscription.objects.create(
        customer=customer,
        plan=plan,
        start_date=start_date,
        end_date=end_date,
        status=Subscription.Status.ACTIVE,
    )

    per_meal_paise = plan.price_paise // plan.duration_days
    orders = [
        Order(
            customer=customer,
            chef=plan.chef,
            subscription=subscription,
            menu_item=menu_item,
            delivery_date=start_date + timedelta(days=offset),
            quantity=1,
            amount_paise=per_meal_paise,
            status=Order.Status.SCHEDULED,
            delivery_address=delivery_address,
        )
        for offset in range(plan.duration_days)
    ]
    Order.objects.bulk_create(orders)
    return subscription
