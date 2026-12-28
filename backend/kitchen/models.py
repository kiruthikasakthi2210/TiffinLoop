from django.conf import settings
from django.db import models


class HomeChefProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="chef_profile",
    )
    kitchen_name = models.CharField(max_length=120)
    bio = models.TextField(blank=True)
    is_verified = models.BooleanField(default=False)
    verified_at = models.DateTimeField(null=True, blank=True)
    is_accepting_orders = models.BooleanField(default=True)
    service_pincode = models.CharField(max_length=10, db_index=True)
    fssai_license_no = models.CharField(max_length=30, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.kitchen_name


class MenuItem(models.Model):
    class Diet(models.TextChoices):
        VEG = "VEG", "Veg"
        NON_VEG = "NON_VEG", "Non-Veg"
        EGG = "EGG", "Egg"

    class MealType(models.TextChoices):
        BREAKFAST = "BREAKFAST", "Breakfast"
        LUNCH = "LUNCH", "Lunch"
        DINNER = "DINNER", "Dinner"

    chef = models.ForeignKey(
        HomeChefProfile,
        on_delete=models.CASCADE,
        related_name="menu_items",
    )
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    diet = models.CharField(
        max_length=10,
        choices=Diet.choices,
        default=Diet.VEG,
    )
    meal_type = models.CharField(
        max_length=15,
        choices=MealType.choices,
        default=MealType.LUNCH,
    )
    price_paise = models.PositiveIntegerField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.chef.kitchen_name})"


class DailyAvailability(models.Model):
    menu_item = models.ForeignKey(
        MenuItem,
        on_delete=models.CASCADE,
        related_name="availabilities",
    )
    date = models.DateField(db_index=True)
    max_portions = models.PositiveIntegerField(default=20)
    remaining_portions = models.PositiveIntegerField(default=20)
    is_available = models.BooleanField(default=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["menu_item", "date"],
                name="unique_menu_item_date",
            ),
        ]
        verbose_name_plural = "Daily availabilities"

    def __str__(self):
        return f"{self.menu_item.name} - {self.date}"
