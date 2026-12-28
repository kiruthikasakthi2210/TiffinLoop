from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsCustomer
from orders.services import BusinessRuleError, quote_checkout
from .serializers import (
    CheckoutQuoteSerializer,
    CheckoutStartSerializer,
    CheckoutVerifySerializer,
)
from .services import start_checkout, verify_payment


class CheckoutQuoteView(APIView):
    permission_classes = [IsCustomer]

    def post(self, request):
        serializer = CheckoutQuoteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            quote = quote_checkout(
                customer=request.user,
                plan_id=serializer.validated_data["plan_id"],
                use_credits=serializer.validated_data["use_credits"],
            )
        except BusinessRuleError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)

        return Response(
            {
                "plan_id": quote["plan"].id,
                "plan_name": quote["plan"].name,
                "total_paise": quote["total_paise"],
                "credits_used_paise": quote["credits_used_paise"],
                "payable_paise": quote["payable_paise"],
            },
            status=status.HTTP_200_OK,
        )


class CheckoutStartView(APIView):
    permission_classes = [IsCustomer]

    def post(self, request):
        serializer = CheckoutStartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            result = start_checkout(
                customer=request.user,
                plan_id=serializer.validated_data["plan_id"],
                menu_item_id=serializer.validated_data["menu_item_id"],
                start_date=serializer.validated_data["start_date"],
                delivery_address=serializer.validated_data["delivery_address"],
                use_credits=serializer.validated_data["use_credits"],
            )
        except BusinessRuleError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(result, status=status.HTTP_200_OK)


class CheckoutVerifyView(APIView):
    permission_classes = [IsCustomer]

    def post(self, request):
        serializer = CheckoutVerifySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            subscription = verify_payment(
                customer=request.user,
                razorpay_order_id=serializer.validated_data["razorpay_order_id"],
                razorpay_payment_id=serializer.validated_data["razorpay_payment_id"],
                razorpay_signature=serializer.validated_data["razorpay_signature"],
            )
        except BusinessRuleError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(
            {
                "status": "VERIFIED",
                "subscription_id": subscription.id,
            },
            status=status.HTTP_200_OK,
        )
