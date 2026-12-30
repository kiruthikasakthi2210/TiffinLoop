import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search, Star } from "lucide-react";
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
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">Explore Home Kitchens</h1>
      <p className="mt-1 text-sm text-gray-600">
        Find verified home chefs delivering fresh tiffins in your pincode.
      </p>

      <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by pincode (e.g. 641001)"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-sky-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 rounded-md bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-gray-200 pt-3 text-xs">
          <span className="font-medium text-gray-500">Diet:</span>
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
              className={`rounded-md px-3 py-1 font-medium ${
                diet === opt.value
                  ? "bg-sky-600 text-white"
                  : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {opt.label}
            </button>
          ))}

          <span className="ml-2 font-medium text-gray-500">Meal:</span>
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
              className={`rounded-md px-3 py-1 font-medium ${
                mealType === opt.value
                  ? "bg-sky-600 text-white"
                  : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-gray-500">Loading kitchens...</div>
      ) : chefs.length === 0 ? (
        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          No verified home chefs found for the selected filters.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chefs.map((chef) => (
            <Link
              key={chef.id}
              to={`/customer/chefs/${chef.id}`}
              className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-5 hover:border-sky-600"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-bold text-gray-900">{chef.kitchen_name}</h2>
                  {chef.average_rating && (
                    <span className="flex items-center gap-1 rounded bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-700">
                      <Star className="h-3 w-3 fill-sky-600 text-sky-600" />
                      {chef.average_rating}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 line-clamp-2 text-sm text-gray-600">
                  {chef.bio || "Freshly prepared home-cooked tiffin meals."}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-500">
                <span>Pincode: {chef.service_pincode}</span>
                <span className="font-semibold text-sky-600">View Menu →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
