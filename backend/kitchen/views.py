from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsHomeChef, IsVerifiedChef
from .models import DailyAvailability, HomeChefProfile, MenuItem
from .serializers import (
    DailyAvailabilitySerializer,
    HomeChefProfileSerializer,
    MenuItemSerializer,
)


class ChefListView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = HomeChefProfileSerializer

    def get_queryset(self):
        qs = HomeChefProfile.objects.filter(is_verified=True, is_accepting_orders=True)
        pincode = self.request.query_params.get("pincode")
        diet = self.request.query_params.get("diet")
        meal_type = self.request.query_params.get("meal_type")

        if pincode:
            qs = qs.filter(service_pincode=pincode.strip())
        if diet:
            qs = qs.filter(menu_items__diet=diet, menu_items__is_active=True)
        if meal_type:
            qs = qs.filter(menu_items__meal_type=meal_type, menu_items__is_active=True)
        return qs.distinct().order_by("kitchen_name")


class ChefDetailView(generics.RetrieveAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = HomeChefProfileSerializer
    queryset = HomeChefProfile.objects.filter(is_verified=True)


class ChefMenuListView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = MenuItemSerializer

    def get_queryset(self):
        chef = get_object_or_404(HomeChefProfile, id=self.kwargs["pk"], is_verified=True)
        qs = MenuItem.objects.filter(chef=chef, is_active=True)
        diet = self.request.query_params.get("diet")
        meal_type = self.request.query_params.get("meal_type")
        if diet:
            qs = qs.filter(diet=diet)
        if meal_type:
            qs = qs.filter(meal_type=meal_type)
        return qs.order_by("meal_type", "name")


class ChefOwnProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsHomeChef]
    serializer_class = HomeChefProfileSerializer

    def get_object(self):
        return get_object_or_404(HomeChefProfile, user=self.request.user)


class ChefMenuManageListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsVerifiedChef]
    serializer_class = MenuItemSerializer

    def get_queryset(self):
        return MenuItem.objects.filter(chef=self.request.user.chef_profile).order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(chef=self.request.user.chef_profile)


class ChefMenuManageDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsVerifiedChef]
    serializer_class = MenuItemSerializer

    def get_queryset(self):
        return MenuItem.objects.filter(chef=self.request.user.chef_profile)


class ChefMenuAvailabilityToggleView(APIView):
    permission_classes = [IsVerifiedChef]

    def post(self, request, pk):
        menu_item = get_object_or_404(MenuItem, id=pk, chef=request.user.chef_profile)
        today = timezone.localdate()
        avail, _ = DailyAvailability.objects.get_or_create(
            menu_item=menu_item,
            date=today,
            defaults={"is_available": True, "max_portions": 20, "remaining_portions": 20},
        )
        if "is_available" in request.data:
            avail.is_available = bool(request.data["is_available"])
        else:
            avail.is_available = not avail.is_available
        avail.save(update_fields=["is_available"])
        return Response(DailyAvailabilitySerializer(avail).data, status=status.HTTP_200_OK)
