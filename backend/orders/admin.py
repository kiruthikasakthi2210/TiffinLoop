from django.contrib import admin

from .models import (
    CreditTransaction,
    MealCreditWallet,
    Order,
    Review,
    Subscription,
    SubscriptionPlan,
)


class OrderInline(admin.TabularInline):
    model = Order
    extra = 0
    can_delete = False
    readonly_fields = (
        "customer",
        "chef",
        "menu_item",
        "delivery_date",
        "quantity",
        "amount_paise",
        "status",
    )


class CreditTransactionInline(admin.TabularInline):
    model = CreditTransaction
    extra = 0
    can_delete = False
    readonly_fields = ("order", "tx_type", "amount_paise", "reason", "created_at")


@admin.register(SubscriptionPlan)
class SubscriptionPlanAdmin(admin.ModelAdmin):
    list_display = ("name", "chef", "duration_days", "meals_per_day", "price_paise", "is_active")
    list_filter = ("is_active", "duration_days")
    search_fields = ("name", "chef__kitchen_name")


@admin.register(Subscription)
class SubscriptionAdmin(admin.ModelAdmin):
    list_display = ("id", "customer", "plan", "start_date", "end_date", "status")
    list_filter = ("status", "start_date")
    search_fields = ("customer__username", "plan__name")
    inlines = [OrderInline]


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("id", "customer", "chef", "menu_item", "delivery_date", "quantity", "amount_paise", "status")
    list_filter = ("status", "delivery_date")
    search_fields = ("customer__username", "chef__kitchen_name", "menu_item__name")


@admin.register(MealCreditWallet)
class MealCreditWalletAdmin(admin.ModelAdmin):
    list_display = ("user", "balance_paise", "updated_at")
    search_fields = ("user__username", "user__email")
    readonly_fields = ("balance_paise", "updated_at")
    inlines = [CreditTransactionInline]


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("id", "order", "customer", "chef", "rating", "created_at")
    list_filter = ("rating",)
    search_fields = ("customer__username", "chef__kitchen_name")
