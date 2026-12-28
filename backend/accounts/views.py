from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import (
    ChefRegisterSerializer,
    CustomerRegisterSerializer,
    UserSerializer,
)


class CustomerRegisterView(generics.CreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = CustomerRegisterSerializer


class ChefRegisterView(generics.CreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = ChefRegisterSerializer


class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)
