from django.core.management.base import BaseCommand
from django.utils import timezone

from accounts.models import User
from kitchen.models import HomeChefProfile, MenuItem
from orders.models import MealCreditWallet, SubscriptionPlan


class Command(BaseCommand):
    help = "Seed initial Tiffin Loop users, verified home chefs, menu items, and subscription plans."

    def handle(self, *args, **options):
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser("admin", "admin@tiffinloop.com", "admin123")
            self.stdout.write(self.style.SUCCESS("Created superuser: admin / admin123"))

        customer, cust_created = User.objects.get_or_create(
            username="demo_customer",
            defaults={
                "email": "customer@tiffinloop.com",
                "role": User.Role.CUSTOMER,
                "phone": "9876500001",
                "pincode": "641001",
                "address": "12 Cross Cut Road, Gandhipuram, Coimbatore",
            },
        )
        if cust_created:
            customer.set_password("demo1234")
            customer.save()
            MealCreditWallet.objects.get_or_create(user=customer, defaults={"balance_paise": 10000})
            self.stdout.write(self.style.SUCCESS("Created demo customer: demo_customer / demo1234"))

        chefs_data = [
            {
                "username": "chef_ananya",
                "email": "ananya@tiffinloop.com",
                "phone": "9876543210",
                "pincode": "641001",
                "address": "RS Puram, Coimbatore",
                "kitchen_name": "Ananya Home Kitchen",
                "bio": "Authentic South Indian home-cooked tiffins made fresh every morning.",
                "fssai": "12423000123456",
                "items": [
                    ("Mini Tiffin Veg Combo", "Idli, Pongal, Vada & Sambar", MenuItem.Diet.VEG, MenuItem.MealType.BREAKFAST, 9000),
                    ("Egg Curry & Chapati Meal", "3 Soft Chapatis with Homestyle Egg Masala", MenuItem.Diet.EGG, MenuItem.MealType.LUNCH, 13000),
                ],
                "plans": [
                    ("Weekly Lunch Plan", "7 days of fresh home-cooked lunch", 7, 1, 70000),
                    ("Monthly Lunch Plan", "30 days of fresh home-cooked lunch", 30, 1, 280000),
                ],
            },
            {
                "username": "chef_meera",
                "email": "meera@tiffinloop.com",
                "phone": "9876543211",
                "pincode": "641004",
                "address": "Peelamedu, Coimbatore",
                "kitchen_name": "Meera's Tiffin Box",
                "bio": "Wholesome North & South Indian homestyle meals with zero preservatives.",
                "fssai": "12423000654321",
                "items": [
                    ("Homestyle Veg Thali", "Phulka, Dal Tadka, Sabzi, Rice & Curd", MenuItem.Diet.VEG, MenuItem.MealType.LUNCH, 12000),
                    ("Pepper Chicken & Parotta", "2 Flaky Parottas with Pepper Chicken", MenuItem.Diet.NON_VEG, MenuItem.MealType.DINNER, 16000),
                ],
                "plans": [
                    ("Weekly Dinner Plan", "7 days of fresh home-cooked dinner", 7, 1, 84000),
                    ("Monthly Veg Thali Plan", "30 days of homestyle veg thali", 30, 1, 320000),
                ],
            },
        ]

        for c in chefs_data:
            chef_user, created = User.objects.get_or_create(
                username=c["username"],
                defaults={
                    "email": c["email"],
                    "role": User.Role.HOME_CHEF,
                    "phone": c["phone"],
                    "pincode": c["pincode"],
                    "address": c["address"],
                },
            )
            if created:
                chef_user.set_password("chef1234")
                chef_user.save()

            profile, _ = HomeChefProfile.objects.get_or_create(
                user=chef_user,
                defaults={
                    "kitchen_name": c["kitchen_name"],
                    "bio": c["bio"],
                    "is_verified": True,
                    "verified_at": timezone.now(),
                    "is_accepting_orders": True,
                    "service_pincode": c["pincode"],
                    "fssai_license_no": c["fssai"],
                },
            )

            for name, desc, diet, meal_type, price in c["items"]:
                MenuItem.objects.get_or_create(
                    chef=profile,
                    name=name,
                    defaults={
                        "description": desc,
                        "diet": diet,
                        "meal_type": meal_type,
                        "price_paise": price,
                        "is_active": True,
                    },
                )

            for pname, pdesc, days, mpd, pprice in c["plans"]:
                SubscriptionPlan.objects.get_or_create(
                    chef=profile,
                    name=pname,
                    defaults={
                        "description": pdesc,
                        "duration_days": days,
                        "meals_per_day": mpd,
                        "price_paise": pprice,
                        "is_active": True,
                    },
                )

        self.stdout.write(self.style.SUCCESS("Tiffin Loop seed_data completed successfully."))
