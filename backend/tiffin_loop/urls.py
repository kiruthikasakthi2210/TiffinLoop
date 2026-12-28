from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from accounts.views import ChefRegisterView, CustomerRegisterView, MeView
from kitchen.views import (
    ChefDetailView,
    ChefListView,
    ChefMenuAvailabilityToggleView,
    ChefMenuListView,
    ChefMenuManageDetailView,
    ChefMenuManageListCreateView,
    ChefOwnProfileView,
)
from orders.views import (
    ChefDashboardSummaryView,
    ChefOrderListView,
    ChefOrderStatusUpdateView,
    CustomerOrderDetailView,
    CustomerOrderListView,
    CustomerSubscriptionListView,
    CustomerWalletView,
    OrderReviewCreateView,
    PauseMealView,
    SubscriptionPlanListView,
)
from payments.views import (
    CheckoutQuoteView,
    CheckoutStartView,
    CheckoutVerifyView,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    # Auth
    path("api/auth/register/", CustomerRegisterView.as_view(), name="auth-register"),
    path("api/auth/register/chef/", ChefRegisterView.as_view(), name="auth-register-chef"),
    path("api/auth/login/", TokenObtainPairView.as_view(), name="auth-login"),
    path("api/auth/refresh/", TokenRefreshView.as_view(), name="auth-refresh"),
    path("api/auth/me/", MeView.as_view(), name="auth-me"),
    # Public / Customer Kitchen
    path("api/chefs/", ChefListView.as_view(), name="chef-list"),
    path("api/chefs/<int:pk>/", ChefDetailView.as_view(), name="chef-detail"),
    path("api/chefs/<int:pk>/menu/", ChefMenuListView.as_view(), name="chef-menu"),
    # Home-Chef Kitchen Management
    path("api/chef/profile/", ChefOwnProfileView.as_view(), name="chef-own-profile"),
    path("api/chef/menu/", ChefMenuManageListCreateView.as_view(), name="chef-menu-manage"),
    path("api/chef/menu/<int:pk>/", ChefMenuManageDetailView.as_view(), name="chef-menu-detail"),
    path(
        "api/chef/menu/<int:pk>/availability/",
        ChefMenuAvailabilityToggleView.as_view(),
        name="chef-menu-availability",
    ),
    # Orders, Subscriptions & Wallet
    path("api/plans/", SubscriptionPlanListView.as_view(), name="plan-list"),
    path("api/subscriptions/", CustomerSubscriptionListView.as_view(), name="subscription-list"),
    path("api/wallet/", CustomerWalletView.as_view(), name="wallet-detail"),
    path("api/orders/", CustomerOrderListView.as_view(), name="order-list"),
    path("api/orders/<int:pk>/", CustomerOrderDetailView.as_view(), name="order-detail"),
    path("api/orders/<int:pk>/pause/", PauseMealView.as_view(), name="order-pause"),
    path("api/orders/<int:pk>/review/", OrderReviewCreateView.as_view(), name="order-review"),
    # Chef Orders & Dashboard
    path("api/chef/dashboard/summary/", ChefDashboardSummaryView.as_view(), name="chef-summary"),
    path("api/chef/orders/", ChefOrderListView.as_view(), name="chef-orders"),
    path("api/chef/orders/<int:pk>/status/", ChefOrderStatusUpdateView.as_view(), name="chef-order-status"),
    # Payments / Checkout
    path("api/checkout/quote/", CheckoutQuoteView.as_view(), name="checkout-quote"),
    path("api/checkout/start/", CheckoutStartView.as_view(), name="checkout-start"),
    path("api/checkout/verify/", CheckoutVerifyView.as_view(), name="checkout-verify"),
]
