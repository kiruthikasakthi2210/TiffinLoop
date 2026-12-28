from rest_framework import serializers


class CheckoutQuoteSerializer(serializers.Serializer):
    plan_id = serializers.IntegerField()
    use_credits = serializers.BooleanField(default=False)


class CheckoutStartSerializer(serializers.Serializer):
    plan_id = serializers.IntegerField()
    menu_item_id = serializers.IntegerField()
    start_date = serializers.DateField()
    delivery_address = serializers.CharField()
    use_credits = serializers.BooleanField(default=False)


class CheckoutVerifySerializer(serializers.Serializer):
    razorpay_order_id = serializers.CharField()
    razorpay_payment_id = serializers.CharField()
    razorpay_signature = serializers.CharField()
