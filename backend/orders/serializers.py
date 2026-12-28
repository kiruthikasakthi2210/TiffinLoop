from rest_framework import serializers

from .models import (
    CreditTransaction,
    MealCreditWallet,
    Order,
    Review,
    Subscription,
    SubscriptionPlan,
)


class SubscriptionPlanSerializer(serializers.ModelSerializer):
    chef_name = serializers.CharField(source="chef.kitchen_name", read_only=True)

    class Meta:
        model = SubscriptionPlan
        fields = (
            "id",
            "chef",
            "chef_name",
            "name",
            "description",
            "duration_days",
            "meals_per_day",
            "price_paise",
            "is_active",
        )


class SubscriptionSerializer(serializers.ModelSerializer):
    plan_name = serializers.CharField(source="plan.name", read_only=True)
    chef_name = serializers.CharField(source="plan.chef.kitchen_name", read_only=True)

    class Meta:
        model = Subscription
        fields = (
            "id",
            "plan",
            "plan_name",
            "chef_name",
            "start_date",
            "end_date",
            "status",
            "created_at",
        )


class OrderSerializer(serializers.ModelSerializer):
    menu_item_name = serializers.CharField(source="menu_item.name", read_only=True)
    menu_item_diet = serializers.CharField(source="menu_item.diet", read_only=True)
    menu_item_meal_type = serializers.CharField(source="menu_item.meal_type", read_only=True)
    chef_name = serializers.CharField(source="chef.kitchen_name", read_only=True)
    customer_name = serializers.CharField(source="customer.username", read_only=True)
    has_review = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = (
            "id",
            "customer",
            "customer_name",
            "chef",
            "chef_name",
            "subscription",
            "menu_item",
            "menu_item_name",
            "menu_item_diet",
            "menu_item_meal_type",
            "delivery_date",
            "quantity",
            "amount_paise",
            "status",
            "delivery_address",
            "has_review",
            "created_at",
        )

    def get_has_review(self, obj):
        return hasattr(obj, "review")


class CreditTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CreditTransaction
        fields = ("id", "order", "tx_type", "amount_paise", "reason", "created_at")


class MealCreditWalletSerializer(serializers.ModelSerializer):
    transactions = CreditTransactionSerializer(many=True, read_only=True)

    class Meta:
        model = MealCreditWallet
        fields = ("balance_paise", "updated_at", "transactions")


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ("id", "order", "rating", "comment", "created_at")
        read_only_fields = ("id", "order", "created_at")
