from django.db import transaction
from rest_framework import serializers

from kitchen.models import HomeChefProfile
from orders.models import MealCreditWallet
from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "email", "role", "phone", "pincode", "address")
        read_only_fields = ("id", "username", "role")


class CustomerRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ("username", "email", "password", "phone", "pincode", "address")

    @transaction.atomic
    def create(self, validated_data):
        password = validated_data.pop("password")
        user = User(**validated_data, role=User.Role.CUSTOMER)
        user.set_password(password)
        user.save()
        MealCreditWallet.objects.create(user=user)
        return user


class ChefRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    kitchen_name = serializers.CharField(max_length=120, write_only=True)
    bio = serializers.CharField(required=False, allow_blank=True, write_only=True)
    service_pincode = serializers.CharField(max_length=10, write_only=True)
    fssai_license_no = serializers.CharField(max_length=30, required=False, allow_blank=True, write_only=True)

    class Meta:
        model = User
        fields = (
            "username",
            "email",
            "password",
            "phone",
            "pincode",
            "address",
            "kitchen_name",
            "bio",
            "service_pincode",
            "fssai_license_no",
        )

    @transaction.atomic
    def create(self, validated_data):
        kitchen_name = validated_data.pop("kitchen_name")
        bio = validated_data.pop("bio", "")
        service_pincode = validated_data.pop("service_pincode")
        fssai_license_no = validated_data.pop("fssai_license_no", "")
        password = validated_data.pop("password")

        user = User(**validated_data, role=User.Role.HOME_CHEF)
        user.set_password(password)
        user.save()

        HomeChefProfile.objects.create(
            user=user,
            kitchen_name=kitchen_name,
            bio=bio,
            service_pincode=service_pincode,
            fssai_license_no=fssai_license_no,
            is_verified=False,
        )
        return user
