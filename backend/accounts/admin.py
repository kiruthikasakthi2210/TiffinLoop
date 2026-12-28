from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("username", "email", "role", "phone", "pincode", "is_staff", "is_active")
    list_filter = ("role", "is_staff", "is_active")
    search_fields = ("username", "email", "phone", "pincode")

    fieldsets = BaseUserAdmin.fieldsets + (
        ("Tiffin Loop Profile", {"fields": ("role", "phone", "pincode", "address")}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ("Tiffin Loop Profile", {"fields": ("role", "phone", "pincode", "address")}),
    )
