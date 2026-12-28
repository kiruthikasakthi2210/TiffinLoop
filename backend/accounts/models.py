from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        CUSTOMER = "CUSTOMER", "Customer"
        HOME_CHEF = "HOME_CHEF", "Home Chef"

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.CUSTOMER,
    )
    phone = models.CharField(max_length=15, blank=True)
    pincode = models.CharField(max_length=10, blank=True, db_index=True)
    address = models.TextField(blank=True)

    def __str__(self):
        return f"{self.username} ({self.role})"
