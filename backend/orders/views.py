from datetime import date

from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsCustomer, IsVerifiedChef
from .models import MealCreditWallet, Order, Review, Subscription, SubscriptionPlan
from .serializers import (
    MealCreditWalletSerializer,
    OrderSerializer,
    ReviewSerializer,
    SubscriptionPlanSerializer,
    SubscriptionSerializer,
)
from .services import (
    BusinessRuleError,
    get_chef_daily_summary,
    pause_meal,
    update_order_status,
)


class SubscriptionPlanListView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = SubscriptionPlanSerializer

    def get_queryset(self):
        qs = SubscriptionPlan.objects.filter(
            is_active=True,
            chef__is_verified=True,
        ).select_related("chef")
        chef_id = self.request.query_params.get("chef")
        if chef_id:
            qs = qs.filter(chef_id=chef_id)
        return qs.order_by("price_paise")


class CustomerSubscriptionListView(generics.ListAPIView):
    permission_classes = [IsCustomer]
    serializer_class = SubscriptionSerializer

    def get_queryset(self):
        return (
            Subscription.objects.filter(customer=self.request.user)
            .select_related("plan", "plan__chef")
            .order_by("-created_at")
        )


class CustomerWalletView(APIView):
    permission_classes = [IsCustomer]

    def get(self, request):
        wallet, _ = MealCreditWallet.objects.prefetch_related("transactions").get_or_create(
            user=request.user
        )
        return Response(MealCreditWalletSerializer(wallet).data)


class CustomerOrderListView(generics.ListAPIView):
    permission_classes = [IsCustomer]
    serializer_class = OrderSerializer

    def get_queryset(self):
        qs = (
            Order.objects.filter(customer=self.request.user)
            .select_related("chef", "menu_item", "customer")
            .order_by("delivery_date", "-created_at")
        )
        status_param = self.request.query_params.get("status")
        if status_param:
            qs = qs.filter(status=status_param)
        return qs


class CustomerOrderDetailView(generics.RetrieveAPIView):
    permission_classes = [IsCustomer]
    serializer_class = OrderSerializer

    def get_queryset(self):
        return Order.objects.filter(customer=self.request.user).select_related(
            "chef", "menu_item", "customer"
        )


class PauseMealView(APIView):
    permission_classes = [IsCustomer]

    def post(self, request, pk):
        try:
            order, new_balance = pause_meal(request.user, pk)
        except BusinessRuleError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(
            {
                "order": OrderSerializer(order).data,
                "wallet_balance_paise": new_balance,
            },
            status=status.HTTP_200_OK,
        )


class OrderReviewCreateView(APIView):
    permission_classes = [IsCustomer]

    def post(self, request, pk):
        order = get_object_or_404(Order, id=pk, customer=request.user)
        if order.status != Order.Status.DELIVERED:
            return Response(
                {"detail": "Only delivered orders can be reviewed."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if hasattr(order, "review"):
            return Response(
                {"detail": "Order has already been reviewed."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer = ReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        review = Review.objects.create(
            order=order,
            customer=request.user,
            chef=order.chef,
            rating=serializer.validated_data["rating"],
            comment=serializer.validated_data.get("comment", ""),
        )
        return Response(ReviewSerializer(review).data, status=status.HTTP_201_CREATED)


class ChefDashboardSummaryView(APIView):
    permission_classes = [IsVerifiedChef]

    def get(self, request):
        date_str = request.query_params.get("date")
        try:
            target_date = date.fromisoformat(date_str) if date_str else timezone.localdate()
        except ValueError:
            return Response(
                {"detail": "Invalid date format. Use YYYY-MM-DD."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        summary = get_chef_daily_summary(request.user.chef_profile, target_date)
        skipped_count = Order.objects.filter(
            chef=request.user.chef_profile,
            delivery_date=target_date,
            status=Order.Status.SKIPPED,
        ).count()
        summary["skipped_count"] = skipped_count
        return Response(summary)


class ChefOrderListView(generics.ListAPIView):
    permission_classes = [IsVerifiedChef]
    serializer_class = OrderSerializer

    def get_queryset(self):
        date_str = self.request.query_params.get("date")
        target_date = date.fromisoformat(date_str) if date_str else timezone.localdate()
        return (
            Order.objects.filter(
                chef=self.request.user.chef_profile,
                delivery_date=target_date,
            )
            .select_related("customer", "menu_item", "chef")
            .order_by("status", "id")
        )


class ChefOrderStatusUpdateView(APIView):
    permission_classes = [IsVerifiedChef]

    def patch(self, request, pk):
        new_status = request.data.get("status")
        if not new_status:
            return Response(
                {"detail": "Field 'status' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            order = update_order_status(request.user.chef_profile, pk, new_status)
        except BusinessRuleError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)
