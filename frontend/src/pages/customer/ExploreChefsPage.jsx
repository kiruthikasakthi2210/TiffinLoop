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
    <div className="min-h-[calc(100vh-57px)] bg-gradient-to-b from-orange-50/80 via-amber-50/30 to-sky-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Top Hero / Discovery Banner */}
      <section className="px-6 pt-10 pb-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Explore Home Kitchens
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Verified neighborhood home chefs delivering fresh, homestyle tiffins in your pincode.
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by pincode (e.g. 641001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-6 py-2 text-sm font-semibold text-white shadow-xs hover:bg-sky-700"
              >
                <Search className="h-4 w-4" />
                Search
              </button>
            </form>

            <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 text-xs">
              <span className="font-semibold text-slate-500">Diet:</span>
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
                      ? "bg-orange-600 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-orange-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}

              <span className="ml-2 font-semibold text-slate-500">Meal:</span>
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
                      ? "bg-teal-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-teal-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lower Content Section */}
      <section className="px-6 pt-2 pb-12">
        <div className="mx-auto max-w-6xl">
          {loading ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">Loading kitchens...</div>
          ) : chefs.length === 0 ? (
            <div className="rounded-2xl border border-white/60 bg-white/90 p-10 text-center text-sm text-slate-500 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400">
              No verified home chefs found for the selected filters.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {chefs.map((chef) => (
                <Link
                  key={chef.id}
                  to={`/customer/chefs/${chef.id}`}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/60 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <div className="h-1.5 w-full bg-gradient-to-r from-orange-400 via-amber-400 to-teal-400" />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{chef.kitchen_name}</h2>
                        {chef.average_rating && (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                            <Star className="h-3 w-3 fill-white text-white" />
                            {chef.average_rating}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                        {chef.bio || "Freshly prepared home-cooked tiffin meals."}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
                      <span className="flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        FSSAI Verified · {chef.service_pincode}
                      </span>
                      <span className="font-semibold text-orange-600 dark:text-orange-400">View Menu →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
