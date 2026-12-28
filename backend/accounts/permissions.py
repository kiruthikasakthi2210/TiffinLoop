from rest_framework.permissions import BasePermission

from accounts.models import User


class IsCustomer(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.CUSTOMER
        )


class IsHomeChef(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.HOME_CHEF
        )


class IsVerifiedChef(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.HOME_CHEF
            and hasattr(request.user, "chef_profile")
            and request.user.chef_profile.is_verified
        )
