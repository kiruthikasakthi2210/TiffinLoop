from django.contrib import admin
from django.utils import timezone

from .models import DailyAvailability, HomeChefProfile, MenuItem


@admin.action(description="Approve selected chefs")
def approve_chefs(modeladmin, request, queryset):
    queryset.update(
        is_verified=True,
        verified_at=timezone.now(),
        is_accepting_orders=True,
    )


@admin.action(description="Suspend selected chefs")
def suspend_chefs(modeladmin, request, queryset):
    queryset.update(
        is_verified=False,
        is_accepting_orders=False,
    )


@admin.register(HomeChefProfile)
class HomeChefProfileAdmin(admin.ModelAdmin):
    list_display = (
        "kitchen_name",
        "user",
        "service_pincode",
        "is_verified",
        "is_accepting_orders",
        "verified_at",
    )
    list_filter = ("is_verified", "is_accepting_orders", "service_pincode")
    search_fields = ("kitchen_name", "user__username", "user__email", "service_pincode", "fssai_license_no")
    actions = [approve_chefs, suspend_chefs]


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ("name", "chef", "diet", "meal_type", "price_paise", "is_active")
    list_filter = ("diet", "meal_type", "is_active")
    search_fields = ("name", "chef__kitchen_name")


@admin.register(DailyAvailability)
class DailyAvailabilityAdmin(admin.ModelAdmin):
    list_display = ("menu_item", "date", "remaining_portions", "max_portions", "is_available")
    list_filter = ("date", "is_available")
    search_fields = ("menu_item__name", "menu_item__chef__kitchen_name")
