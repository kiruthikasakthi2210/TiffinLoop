import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search, ShieldCheck, Star } from "lucide-react";
import api from "../../api/axios";

export default function ExploreChefsPage() {
  const [chefs, setChefs] = useState([]);
  const [pincode, setPincode] = useState("");
  const [diet, setDiet] = useState("");
  const [mealType, setMealType] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchChefs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (pincode.trim()) params.pincode = pincode.trim();
      if (diet) params.diet = diet;
      if (mealType) params.meal_type = mealType;
      const { data } = await api.get("/chefs/", { params });
      setChefs(data.results || data);
    } catch {
      setChefs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChefs();
  }, [diet, mealType]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchChefs();
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      {/* Asymmetric Editorial Hero */}
      <div className="grid gap-8 border-b border-[#E6E0D4] pb-8 dark:border-[#2C332F] md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#143326] dark:text-[#E5A93C]">
            Neighborhood Tiffin Guild
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-bold tracking-tight text-[#1F2421] dark:text-[#FAF7F2] md:text-5xl">
            Explore Home Kitchens
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5A5F5B] dark:text-[#B8B4AC]">
            Hand-crafted, homestyle meals cooked fresh every morning by verified local chefs in your pincode.
          </p>
        </div>

        <div className="md:col-span-5">
          <form onSubmit={handleSearch} className="flex items-center border-b-2 border-[#143326] pb-2 dark:border-[#E5A93C]">
            <MapPin className="mr-2.5 h-4 w-4 shrink-0 text-[#143326] dark:text-[#E5A93C]" />
            <input
              type="text"
              placeholder="Enter pincode (e.g. 641001)"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full bg-transparent text-sm text-[#1F2421] placeholder:text-[#7A7E79] focus:outline-none dark:text-[#FAF7F2]"
            />
            <button
              type="submit"
              className="ml-2 flex shrink-0 items-center gap-1.5 rounded-md bg-[#143326] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:bg-[#1d4735] dark:bg-[#E5A93C] dark:text-[#143326] dark:hover:bg-[#d69b2f]"
            >
              <Search className="h-3.5 w-3.5" />
              Find
            </button>
          </form>
        </div>
      </div>

      {/* Filter Row */}
      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="mr-1 font-semibold uppercase tracking-wider text-[#5A5F5B] dark:text-[#B8B4AC]">
          Diet:
        </span>
        {[
          { label: "All", value: "" },
          { label: "Veg", value: "VEG" },
          { label: "Non-Veg", value: "NON_VEG" },
          { label: "Egg", value: "EGG" },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setDiet(opt.value)}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              diet === opt.value
                ? "bg-[#143326] text-[#FAF7F2] dark:bg-[#E5A93C] dark:text-[#143326]"
                : "border border-[#E6E0D4] bg-white text-[#1F2421] hover:border-[#143326] dark:border-[#2C332F] dark:bg-[#1B201D] dark:text-[#FAF7F2]"
            }`}
          >
            {opt.label}
          </button>
        ))}

        <span className="ml-3 mr-1 font-semibold uppercase tracking-wider text-[#5A5F5B] dark:text-[#B8B4AC]">
          Meal:
        </span>
        {[
          { label: "All", value: "" },
          { label: "Breakfast", value: "BREAKFAST" },
          { label: "Lunch", value: "LUNCH" },
          { label: "Dinner", value: "DINNER" },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setMealType(opt.value)}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              mealType === opt.value
                ? "bg-[#143326] text-[#FAF7F2] dark:bg-[#E5A93C] dark:text-[#143326]"
                : "border border-[#E6E0D4] bg-white text-[#1F2421] hover:border-[#143326] dark:border-[#2C332F] dark:bg-[#1B201D] dark:text-[#FAF7F2]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Printed Menu Cards */}
      <div className="mt-8">
        {loading ? (
          <div className="py-12 text-center text-sm text-[#5A5F5B] dark:text-[#B8B4AC]">
            Loading kitchens...
          </div>
        ) : chefs.length === 0 ? (
          <div className="border border-[#E6E0D4] bg-white p-10 text-center text-sm text-[#5A5F5B] dark:border-[#2C332F] dark:bg-[#1B201D] dark:text-[#B8B4AC]">
            No verified home chefs found for the selected filters.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {chefs.map((chef) => (
              <Link
                key={chef.id}
                to={`/customer/chefs/${chef.id}`}
                className="group flex flex-col justify-between border border-[#E6E0D4] border-t-4 border-t-[#143326] bg-white p-6 transition hover:border-[#143326] dark:border-[#2C332F] dark:border-t-[#E5A93C] dark:bg-[#1B201D]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-editorial text-xl font-bold text-[#1F2421] dark:text-[#FAF7F2]">
                      {chef.kitchen_name}
                    </h2>
                    {chef.average_rating && (
                      <span className="flex items-center gap-1 rounded border border-[#E6E0D4] bg-[#FAF7F2] px-2 py-0.5 text-xs font-semibold text-[#143326] dark:border-[#2C332F] dark:bg-[#121513] dark:text-[#E5A93C]">
                        <Star className="h-3 w-3 fill-current" />
                        {chef.average_rating}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#5A5F5B] dark:text-[#B8B4AC]">
                    {chef.bio || "Freshly prepared home-cooked tiffin meals."}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E6E0D4] pt-4 text-xs dark:border-[#2C332F]">
                  <span className="inline-flex items-center gap-1 rounded border border-[#143326]/20 px-2 py-0.5 font-medium text-[#143326] dark:border-[#E5A93C]/30 dark:text-[#E5A93C]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    FSSAI · {chef.service_pincode}
                  </span>
                  <span className="font-semibold text-[#143326] underline-offset-4 group-hover:underline dark:text-[#E5A93C]">
                    View Menu →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
