from datetime import date
from uuid import uuid4

import razorpay
from django.conf import settings
from django.db import transaction

from orders.services import (
    BusinessRuleError,
    create_subscription_with_orders,
    quote_checkout,
    spend_credits,
)
from .models import PaymentLog


def is_razorpay_configured():
    return bool(settings.RAZORPAY_KEY_ID and settings.RAZORPAY_KEY_SECRET)


def get_razorpay_client():
    if not is_razorpay_configured():
        raise BusinessRuleError("Razorpay credentials are not configured.")
    return razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))


@transaction.atomic
def start_checkout(customer, plan_id, menu_item_id, start_date, delivery_address, use_credits=False):
    quote = quote_checkout(customer, plan_id, use_credits=use_credits)
    payable_paise = quote["payable_paise"]
    credits_used_paise = quote["credits_used_paise"]

    start_date_str = start_date.isoformat() if isinstance(start_date, date) else str(start_date)
    intent = {
        "plan_id": plan_id,
        "menu_item_id": menu_item_id,
        "start_date": start_date_str,
        "delivery_address": delivery_address,
        "credits_used_paise": credits_used_paise,
    }

    if payable_paise == 0:
        if credits_used_paise > 0:
            spend_credits(
                user=customer,
                amount_paise=credits_used_paise,
                reason=f"SUBSCRIPTION_CHECKOUT_PLAN_{plan_id}_{start_date_str}",
            )
        subscription = create_subscription_with_orders(
            customer=customer,
            plan_id=plan_id,
            menu_item_id=menu_item_id,
            start_date=date.fromisoformat(start_date_str),
            delivery_address=delivery_address,
        )
        return {
            "status": "COMPLETED_WITH_CREDITS",
            "subscription_id": subscription.id,
            "credits_used_paise": credits_used_paise,
            "payable_paise": 0,
        }

    if not is_razorpay_configured():
        if credits_used_paise > 0:
            spend_credits(
                user=customer,
                amount_paise=credits_used_paise,
                reason=f"SUBSCRIPTION_DEMO_PLAN_{plan_id}_{start_date_str}",
            )
        subscription = create_subscription_with_orders(
            customer=customer,
            plan_id=plan_id,
            menu_item_id=menu_item_id,
            start_date=date.fromisoformat(start_date_str),
            delivery_address=delivery_address,
        )
        PaymentLog.objects.create(
            user=customer,
            razorpay_order_id=f"demo_order_{uuid4().hex[:12]}",
            razorpay_payment_id="demo_payment_mock",
            razorpay_signature="TEST_MOCK",
            amount_paise=payable_paise,
            status=PaymentLog.Status.VERIFIED,
            intent=intent,
            raw_response={
                "mode": "DEMO",
                "note": "Simulated test payment (Razorpay keys not configured)",
            },
        )
        return {
            "status": "COMPLETED_DEMO",
            "subscription_id": subscription.id,
            "credits_used_paise": credits_used_paise,
            "payable_paise": payable_paise,
        }

    client = get_razorpay_client()
    rp_order = client.order.create(
        {
            "amount": payable_paise,
            "currency": "INR",
            "payment_capture": 1,
        }
    )

    payment_log = PaymentLog.objects.create(
        user=customer,
        razorpay_order_id=rp_order["id"],
        amount_paise=payable_paise,
        status=PaymentLog.Status.CREATED,
        intent=intent,
        raw_response=rp_order,
    )

    return {
        "status": "PAYMENT_REQUIRED",
        "razorpay_order_id": payment_log.razorpay_order_id,
        "amount_paise": payable_paise,
        "credits_used_paise": credits_used_paise,
        "razorpay_key_id": settings.RAZORPAY_KEY_ID,
    }


@transaction.atomic
def verify_payment(customer, razorpay_order_id, razorpay_payment_id, razorpay_signature):
    try:
        payment_log = PaymentLog.objects.select_for_update().get(
            razorpay_order_id=razorpay_order_id,
            user=customer,
        )
    except PaymentLog.DoesNotExist:
        raise BusinessRuleError("Payment log not found.")

    if payment_log.status == PaymentLog.Status.VERIFIED:
        raise BusinessRuleError("Payment has already been verified.")

    if not is_razorpay_configured():
        if credits_used_paise > 0:
            spend_credits(
                user=customer,
                amount_paise=credits_used_paise,
                reason=f"SUBSCRIPTION_DEMO_PLAN_{plan_id}_{start_date_str}",
            )
        subscription = create_subscription_with_orders(
            customer=customer,
            plan_id=plan_id,
            menu_item_id=menu_item_id,
            start_date=date.fromisoformat(start_date_str),
            delivery_address=delivery_address,
        )
        PaymentLog.objects.create(
            user=customer,
            razorpay_order_id=f"demo_order_{uuid4().hex[:12]}",
            razorpay_payment_id="demo_payment_mock",
            razorpay_signature="TEST_MOCK",
            amount_paise=payable_paise,
            status=PaymentLog.Status.VERIFIED,
            intent=intent,
            raw_response={
                "mode": "DEMO",
                "note": "Simulated test payment (Razorpay keys not configured)",
            },
        )
        return {
            "status": "COMPLETED_DEMO",
            "subscription_id": subscription.id,
            "credits_used_paise": credits_used_paise,
            "payable_paise": payable_paise,
        }

    client = get_razorpay_client()
    try:
        client.utility.verify_payment_signature(
            {
                "razorpay_order_id": razorpay_order_id,
                "razorpay_payment_id": razorpay_payment_id,
                "razorpay_signature": razorpay_signature,
            }
        )
    except razorpay.errors.SignatureVerificationError as exc:
        payment_log.status = PaymentLog.Status.FAILED
        payment_log.error_message = str(exc)
        payment_log.save(update_fields=["status", "error_message", "updated_at"])
        raise BusinessRuleError("Invalid Razorpay payment signature.")

    payment_log.razorpay_payment_id = razorpay_payment_id
    payment_log.razorpay_signature = razorpay_signature
    payment_log.status = PaymentLog.Status.VERIFIED
    payment_log.save(
        update_fields=[
            "razorpay_payment_id",
            "razorpay_signature",
            "status",
            "updated_at",
        ]
    )

    intent = payment_log.intent
    credits_used_paise = intent.get("credits_used_paise", 0)
    if credits_used_paise > 0:
        spend_credits(
            user=customer,
            amount_paise=credits_used_paise,
            reason=f"SUBSCRIPTION_PAYMENT_{payment_log.razorpay_order_id}",
        )

    subscription = create_subscription_with_orders(
        customer=customer,
        plan_id=intent["plan_id"],
        menu_item_id=intent["menu_item_id"],
        start_date=date.fromisoformat(intent["start_date"]),
        delivery_address=intent["delivery_address"],
    )
    return subscription
