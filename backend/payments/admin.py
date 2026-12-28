from django.contrib import admin

from .models import PaymentLog


@admin.register(PaymentLog)
class PaymentLogAdmin(admin.ModelAdmin):
    list_display = ("razorpay_order_id", "user", "amount_paise", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("razorpay_order_id", "razorpay_payment_id", "user__username")
    readonly_fields = (
        "user",
        "razorpay_order_id",
        "razorpay_payment_id",
        "razorpay_signature",
        "amount_paise",
        "status",
        "intent",
        "raw_response",
        "error_message",
        "created_at",
        "updated_at",
    )

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
