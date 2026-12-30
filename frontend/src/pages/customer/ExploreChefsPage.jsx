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
    <div className="mx-auto max-w-[1360px] px-6 py-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#1A252C] dark:text-white">
          Verified Home-Chefs Near You
        </h1>
        <p className="mt-1 text-sm text-[#5C6B73] dark:text-slate-300">
          Freshly cooked daily tiffins in your neighborhood with flexible 9 PM pause carry-forward.
        </p>
      </div>

      {/* Discovery & Filter Bar */}
      <div className="mt-5 rounded-2xl border border-[#DCE5E9] bg-[#FFFFFF] p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <MapPin className="absolute left-3.5 top-2.5 h-4 w-4 text-[#5C6B73]" />
            <input
              type="text"
              placeholder="Search home-chefs by pincode (e.g. 641001)"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] py-2 pl-10 pr-4 text-sm text-[#1A252C] placeholder:text-[#5C6B73] focus:border-[#1E4D5C] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1E4D5C] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#163a45]"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>

        <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#DCE5E9] pt-3.5 text-xs">
          <span className="font-semibold text-[#5C6B73]">Diet:</span>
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
              className={`rounded-full px-3.5 py-1 font-semibold transition ${
                diet === opt.value
                  ? "bg-[#1E4D5C] text-white"
                  : "border border-[#DCE5E9] bg-[#F1F5F7] text-[#1A252C] hover:bg-[#E6F2F4]"
              }`}
            >
              {opt.label}
            </button>
          ))}

          <span className="ml-2 font-semibold text-[#5C6B73]">Meal:</span>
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
              className={`rounded-full px-3.5 py-1 font-semibold transition ${
                mealType === opt.value
                  ? "bg-[#1E4D5C] text-white"
                  : "border border-[#DCE5E9] bg-[#F1F5F7] text-[#1A252C] hover:bg-[#E6F2F4]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-sm text-[#5C6B73]">Loading kitchens...</div>
      ) : chefs.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#DCE5E9] bg-white p-10 text-center text-sm text-[#5C6B73]">
          No verified home chefs found for the selected filters.
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chefs.map((chef) => (
            <Link
              key={chef.id}
              to={`/customer/chefs/${chef.id}`}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE5E9] bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#1E4D5C] dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#1A252C] dark:text-white">
                    {chef.kitchen_name}
                  </h2>
                  {chef.average_rating && (
                    <span className="flex items-center gap-1 rounded-full bg-[#E6F2F4] px-2.5 py-0.5 text-xs font-semibold text-[#1E4D5C]">
                      <Star className="h-3 w-3 fill-[#1E4D5C]" />
                      {chef.average_rating}
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-[#5C6B73]">
                  {chef.bio || "Freshly prepared home-cooked tiffin meals."}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#DCE5E9] pt-3.5 text-xs">
                <span className="flex items-center gap-1 font-medium text-[#1E4D5C]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0E7C7B]" />
                  Pincode: {chef.service_pincode}
                </span>
                <span className="font-semibold text-[#0E7C7B]">View Menu →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
