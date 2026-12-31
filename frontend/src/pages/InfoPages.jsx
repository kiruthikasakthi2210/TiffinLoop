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
      title: "Live Kitchen Dispatch",
      desc: "Track your tiffin from Scheduled to Preparing, Out for Delivery, and Delivered in real time.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-[#143326] dark:text-white">
        Our Services
      </h1>
      <p className="mt-2 text-sm text-[#5C6B73] dark:text-slate-300">
        Designed for students, working professionals, and families seeking wholesome daily home food.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-display text-lg font-bold text-[#143326] dark:text-[#E5A93C]">
              {s.title}
            </h2>
            <p className="mt-2 text-sm text-[#5C6B73] dark:text-slate-300">{s.desc}</p>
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
      <h1 className="font-display text-3xl font-bold text-[#143326] dark:text-white">
        Serviceable Locations
      </h1>
      <p className="mt-2 text-sm text-[#5C6B73] dark:text-slate-300">
        Hyperlocal delivery across Coimbatore neighborhoods to keep meals hot and fresh.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {zones.map((z) => (
          <div
            key={z.pincode}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="rounded-full bg-[#E6F2F4] px-3 py-1 text-xs font-bold text-[#1E4D5C]">
              Pincode {z.pincode}
            </span>
            <h2 className="mt-3 font-display text-lg font-bold text-[#143326] dark:text-white">
              {z.area}
            </h2>
            <p className="mt-1 text-xs text-[#5C6B73] dark:text-slate-300">{z.chefs}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FaqPage() {
  const faqs = [
    {
      q: "How does the 9 PM Pause Rule work?",
      a: "You can pause any scheduled meal before 9:00 PM IST the previous evening. The meal amount is instantly credited to your Meal Credit Wallet.",
    },
    {
      q: "Are all home chefs verified?",
      a: "Yes. Every home chef on TiffinLoop is verified with kitchen hygiene checks and FSSAI registration details before going live.",
    },
    {
      q: "How do I use my Meal Credits?",
      a: "During subscription checkout, toggle 'Apply Meal Credits' to automatically deduct your wallet balance from the payable total.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-[#143326] dark:text-white">
        Frequently Asked Questions
      </h1>
      <div className="mt-8 space-y-4">
        {faqs.map((f) => (
          <div
            key={f.q}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-display text-base font-bold text-[#143326] dark:text-[#E5A93C]">
              {f.q}
            </h2>
            <p className="mt-2 text-sm text-[#5C6B73] dark:text-slate-300">{f.a}</p>
          </div>
        ))}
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
      <h1 className="font-display text-3xl font-bold text-[#143326] dark:text-white">
        TiffinLoop Journal
      </h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {posts.map((p) => (
          <article
            key={p.title}
            className="rounded-2xl border border-[#DCE5E9] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="text-xs font-semibold text-[#0E7C7B] dark:text-[#E5A93C]">
              {p.date}
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#143326] dark:text-white">
              {p.title}
            </h2>
            <p className="mt-2 text-sm text-[#5C6B73] dark:text-slate-300">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="rounded-2xl border border-[#DCE5E9] bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-3xl font-bold text-[#143326] dark:text-white">
          About TiffinLoop
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#5C6B73] dark:text-slate-300">
          TiffinLoop connects neighborhood home chefs with subscribers looking for clean,
          homestyle daily meals. Built in Coimbatore, our platform empowers local kitchens
          with predictable daily prep counts while giving customers flexible meal-pause credits.
        </p>
      </div>
    </div>
  );
}
