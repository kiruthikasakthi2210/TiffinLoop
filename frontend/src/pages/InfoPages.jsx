import { useState } from "react";
import { ChevronDown, MessageCircle, Phone, Star } from "lucide-react";

export function ServicesPage() {
  const services = [
    {
      title: "Daily Tiffin Subscriptions",
      desc: "Weekly and monthly Breakfast, Lunch, and Dinner plans cooked fresh by verified neighborhood home chefs.",
    },
    {
      title: "9 PM Smart Meal Pause",
      desc: "Going out tomorrow? Pause any scheduled meal before 9:00 PM IST and get 100% credit added to your Meal Wallet.",
    },
    {
      title: "Corporate & Party Catering",
      desc: "Bulk homestyle meals for office lunches, birthday parties, and housewarming functions in Coimbatore.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-[#143326]">Our Services</h1>
      <p className="mt-2 text-sm text-[#5C6B73]">
        Designed for students, working professionals, and families seeking wholesome daily home food.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-6 shadow-xs"
          >
            <h2 className="font-display text-lg font-bold text-[#143326]">{s.title}</h2>
            <p className="mt-2 text-sm text-[#5C6B73]">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LocationPage() {
  const zones = [
    { pincode: "641001", area: "RS Puram & Gandhipuram", chefs: "12+ Verified Kitchens" },
    { pincode: "641004", area: "Peelamedu & Hopes", chefs: "15+ Verified Kitchens" },
    { pincode: "641011", area: "Saibaba Colony", chefs: "8+ Verified Kitchens" },
    { pincode: "641014", area: "Civil Aerodrome", chefs: "6+ Verified Kitchens" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-[#143326]">Serviceable Locations</h1>
      <p className="mt-2 text-sm text-[#5C6B73]">
        Hyperlocal delivery across Coimbatore neighborhoods to keep meals hot and fresh.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {zones.map((z) => (
          <div
            key={z.pincode}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-5 shadow-xs"
          >
            <span className="rounded-full bg-[#E6F2F4] px-3 py-1 text-xs font-bold text-[#1E4D5C]">
              Pincode {z.pincode}
            </span>
            <h2 className="mt-3 font-display text-lg font-bold text-[#143326]">{z.area}</h2>
            <p className="mt-1 text-xs text-[#5C6B73]">{z.chefs}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const FAQ_CATEGORIES = [
  {
    category: "Ordering",
    items: [
      {
        q: "How do I place an order on TiffinLoop?",
        a: "Choose a verified home chef in your pincode, select a daily dish and subscription plan, and complete checkout using UPI, Card, or Meal Credits.",
      },
      {
        q: "Is there a minimum order amount or how early should I order?",
        a: "You can start with a 7-day Weekly Plan or 30-day Monthly Plan. Orders for the next day should be placed before 9:00 PM IST.",
      },
      {
        q: "Can I place recurring daily orders or order via WhatsApp?",
        a: "Yes! Every subscription automatically schedules your daily meals, and you can also reach us on WhatsApp at +91 98765 43210 for assistance.",
      },
    ],
  },
  {
    category: "Delivery",
    items: [
      {
        q: "Which areas in Coimbatore do you deliver to?",
        a: "We deliver across Peelamedu, RS Puram, Saravanampatti, Kalapatti, Vadavalli, Ramanathapuram, Sundarapuram, Podanur, and nearby zones.",
      },
      {
        q: "Is delivery free and what are the time slots?",
        a: "Yes, hyperlocal delivery is included. Breakfast arrives 7:30–9:00 AM, Lunch 12:15–1:30 PM, and Dinner 7:30–8:45 PM.",
      },
      {
        q: "Do you deliver on Sundays?",
        a: "Yes, most of our partner home kitchens operate 7 days a week including Sundays.",
      },
    ],
  },
  {
    category: "Pricing",
    items: [
      {
        q: "How much does a meal cost and are there hidden charges?",
        a: "Homestyle meals start around ₹60–₹135 per meal depending on the kitchen and plan. There are zero hidden delivery or packaging fees.",
      },
    ],
  },
  {
    category: "Food & Menu",
    items: [
      {
        q: "Is the food 100% homemade and do you offer Veg & Non-Veg?",
        a: "Yes, every meal is cooked fresh in verified neighborhood home kitchens. Both Pure Veg, Egg, and Non-Veg rotating menus are available.",
      },
    ],
  },
  {
    category: "Hygiene & Safety",
    items: [
      {
        q: "How do you ensure kitchen hygiene and freshness?",
        a: "All partner chefs hold FSSAI registration, use fresh locally sourced ingredients, and cook in small batches using cold-pressed oils.",
      },
    ],
  },
  {
    category: "Subscriptions",
    items: [
      {
        q: "How does pausing a subscription work if I travel?",
        a: "Pause any upcoming meal before 9:00 PM IST in My Orders. 100% of that meal's value is credited to your Meal Wallet for future renewals.",
      },
    ],
  },
  {
    category: "Corporate & Catering",
    items: [
      {
        q: "Do you handle office lunch delivery and 200-person events with GST invoices?",
        a: "Yes, we support daily corporate lunch boxes and bulk catering up to 200+ guests with proper GST billing.",
      },
    ],
  },
  {
    category: "Parties & Events",
    items: [
      {
        q: "Can I book birthday party or housewarming catering?",
        a: "Yes! Contact us via Call or WhatsApp for customized homestyle party menus (minimum 15 plates).",
      },
    ],
  },
  {
    category: "Payment",
    items: [
      {
        q: "What payment methods are accepted and what is the refund policy?",
        a: "We accept GPay, PhonePe, Paytm, UPI, Visa/Mastercard, and Razorpay. Paused meals are refunded as instant Meal Wallet credits.",
      },
    ],
  },
  {
    category: "Special Needs",
    items: [
      {
        q: "Can I order for senior citizens living alone, school tiffins, or hotel guests?",
        a: "Yes, many families subscribe on behalf of elderly parents, school-going kids, or visiting guests in Coimbatore.",
      },
    ],
  },
  {
    category: "About",
    items: [
      {
        q: "Is TiffinLoop a physical restaurant?",
        a: "No, TiffinLoop is a hyperlocal platform run by verified neighborhood home cooks across Coimbatore.",
      },
    ],
  },
];

export function FaqPage() {
  const [openCat, setOpenCat] = useState("Ordering");

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-[#143326]">
        Frequently Asked Questions
      </h1>
      <p className="mt-2 text-sm text-[#5C6B73]">
        Everything customers ask us about ordering homemade food in Coimbatore — answered honestly.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href="tel:+919876543210"
          className="inline-flex items-center gap-2 rounded-full bg-[#143326] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition hover:bg-[#1E4D5C]"
        >
          <Phone className="h-3.5 w-3.5 text-[#E5A93C]" />
          Call to Order
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#143326]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#143326] transition hover:bg-[#E6F2F4]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#0E7C7B]" />
          WhatsApp
        </a>
      </div>

      <div className="mt-8 space-y-3">
        {FAQ_CATEGORIES.map((cat) => {
          const isOpen = openCat === cat.category;
          return (
            <div
              key={cat.category}
              className="overflow-hidden rounded-2xl border border-[#DCE5E9] bg-white shadow-xs"
            >
              <button
                type="button"
                onClick={() => setOpenCat(isOpen ? "" : cat.category)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-display text-base font-bold text-[#143326]">
                  {cat.category}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#5C6B73] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="space-y-4 border-t border-[#DCE5E9] px-6 py-4">
                  {cat.items.map((item) => (
                    <div key={item.q}>
                      <h3 className="text-sm font-bold text-[#143326]">{item.q}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C6B73]">{item.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BlogPage() {
  const posts = [
    {
      title: "Why Hyperlocal Home Tiffins Beat Cloud Kitchens",
      date: "Dec 2026",
      excerpt: "Freshly ground masalas, zero preservatives, and neighborhood delivery within 3 km.",
    },
    {
      title: "How Meal Credits Eliminate Food Waste",
      date: "Dec 2026",
      excerpt: "Our 9 PM cut-off lets home chefs cook exact portions while subscribers never lose money.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-[#143326]">TiffinLoop Journal</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {posts.map((p) => (
          <article
            key={p.title}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-6 shadow-xs"
          >
            <span className="text-xs font-semibold text-[#0E7C7B]">{p.date}</span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#143326]">{p.title}</h2>
            <p className="mt-2 text-sm text-[#5C6B73]">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

const SAMPLE_CHEFS = [
  {
    name: "Lakshmi Narayanan",
    specialty: "South Indian Traditional Meals",
    area: "RS Puram",
    experience: "12 yrs experience",
    rating: "4.9",
  },
  {
    name: "Kavitha Raj",
    specialty: "Millet & Diet Tiffins",
    area: "Peelamedu",
    experience: "8 yrs experience",
    rating: "4.8",
  },
  {
    name: "Meena Sundaram",
    specialty: "Homestyle Veg & Non-Veg Curries",
    area: "Saravanampatti",
    experience: "10 yrs experience",
    rating: "4.9",
  },
  {
    name: "Priya Venkatesh",
    specialty: "Kids Tiffin & Healthy Bowls",
    area: "Vadavalli",
    experience: "6 yrs experience",
    rating: "4.8",
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-2xl border border-[#DCE5E9] bg-white p-8 shadow-xs">
        <h1 className="font-display text-3xl font-bold text-[#143326]">About TiffinLoop</h1>
        <p className="mt-4 text-sm leading-relaxed text-[#5C6B73]">
          TiffinLoop connects neighborhood home chefs with subscribers looking for clean,
          homestyle daily meals. Built in Coimbatore, our platform empowers local kitchens
          with predictable daily prep counts while giving customers flexible meal-pause credits.
        </p>
      </div>

      <h2 className="font-display mt-10 text-2xl font-bold text-[#143326]">
        Meet Our Home Chefs
      </h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SAMPLE_CHEFS.map((chef) => (
          <div
            key={chef.name}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#E6F2F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E4D5C]">
                {chef.area}
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-[#143326]">
                <Star className="h-3.5 w-3.5 fill-[#E5A93C] text-[#E5A93C]" />
                {chef.rating}
              </span>
            </div>
            <h3 className="font-display mt-3 text-base font-bold text-[#143326]">{chef.name}</h3>
            <p className="mt-1 text-xs font-medium text-[#0E7C7B]">{chef.specialty}</p>
            <p className="mt-2 text-xs text-[#5C6B73]">{chef.experience}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
