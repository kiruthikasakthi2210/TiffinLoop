from django.db.models import Avg
from django.utils import timezone
from rest_framework import serializers

from .models import DailyAvailability, HomeChefProfile, MenuItem


class HomeChefProfileSerializer(serializers.ModelSerializer):
    average_rating = serializers.SerializerMethodField()
    review_count = serializers.SerializerMethodField()

    class Meta:
        model = HomeChefProfile
        fields = (
            "id",
            "kitchen_name",
            "bio",
            "is_verified",
            "verified_at",
            "is_accepting_orders",
            "service_pincode",
            "fssai_license_no",
            "average_rating",
            "review_count",
        )
        read_only_fields = ("id", "is_verified", "verified_at", "average_rating", "review_count")

    def get_average_rating(self, obj):
        avg = obj.reviews.aggregate(avg=Avg("rating"))["avg"]
        return round(avg, 1) if avg is not None else None

    def get_review_count(self, obj):
        return obj.reviews.count()


class DailyAvailabilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = DailyAvailability
        fields = ("id", "date", "max_portions", "remaining_portions", "is_available")


class MenuItemSerializer(serializers.ModelSerializer):
    today_availability = serializers.SerializerMethodField()

    class Meta:
        model = MenuItem
        fields = (
            "id",
            "chef",
            "name",
            "description",
            "diet",
            "meal_type",
            "price_paise",
            "is_active",
            "today_availability",
        )
        read_only_fields = ("id", "chef", "today_availability")

    def get_today_availability(self, obj):
        today = timezone.localdate()
        avail = obj.availabilities.filter(date=today).first()
        if not avail:
            return {"date": str(today), "is_available": True, "remaining_portions": 20, "max_portions": 20}
        return DailyAvailabilitySerializer(avail).data
