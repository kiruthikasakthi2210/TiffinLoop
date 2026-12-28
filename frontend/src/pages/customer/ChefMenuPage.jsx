import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Star } from "lucide-react";
import api from "../../api/axios";
import { formatPaise } from "../../utils/money";

export default function ChefMenuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [chef, setChef] = useState(null);
  const [menu, setMenu] = useState([]);
  const [plans, setPlans] = useState([]);
  const [selectedMenuId, setSelectedMenuId] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [chefRes, menuRes, plansRes] = await Promise.all([
          api.get(`/chefs/${id}/`),
          api.get(`/chefs/${id}/menu/`),
          api.get(`/plans/`, { params: { chef: id } }),
        ]);
        setChef(chefRes.data);
        const menuList = menuRes.data.results || menuRes.data;
        const planList = plansRes.data.results || plansRes.data;
        setMenu(menuList);
        setPlans(planList);
        if (menuList.length > 0) setSelectedMenuId(menuList[0].id);
        if (planList.length > 0) setSelectedPlanId(planList[0].id);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleProceed = () => {
    if (!selectedPlanId || !selectedMenuId) return;
    navigate("/customer/checkout", {
      state: {
        planId: selectedPlanId,
        menuItemId: selectedMenuId,
        chefName: chef?.kitchen_name,
      },
    });
  };

  if (loading) {
    return <div className="py-16 text-center text-[#5C6B73]">Loading kitchen...</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <button
        onClick={() => navigate("/customer")}
        className="mb-4 flex items-center gap-1 text-sm font-medium text-[#5C6B73] hover:text-[#1E4D5C]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Kitchens
      </button>

      {chef && (
        <div className="rounded-2xl bg-[#FFFFFF] p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#1A252C]">{chef.kitchen_name}</h1>
              <p className="mt-1 text-sm text-[#5C6B73]">{chef.bio}</p>
            </div>
            {chef.average_rating && (
              <span className="flex items-center gap-1 rounded-full bg-[#E6F2F4] px-3 py-1 text-sm font-semibold text-[#1E4D5C]">
                <Star className="h-4 w-4 fill-[#1E4D5C]" />
                {chef.average_rating} ({chef.review_count})
              </span>
            )}
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-bold text-[#1A252C]">1. Select Daily Dish</h2>
          <div className="mt-3 space-y-3">
            {menu.map((item) => (
              <label
                key={item.id}
                className={`block cursor-pointer rounded-xl bg-white p-4 ring-1 transition ${
                  selectedMenuId === item.id
                    ? "ring-2 ring-[#1E4D5C]"
                    : "ring-slate-200 hover:ring-[#4A8E9E]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="menu_item"
                      checked={selectedMenuId === item.id}
                      onChange={() => setSelectedMenuId(item.id)}
                      className="accent-[#1E4D5C]"
                    />
                    <span className="font-semibold text-[#1A252C]">{item.name}</span>
                  </div>
                  <span className="rounded-full bg-[#E6F2F4] px-2.5 py-0.5 text-xs font-medium text-[#1E4D5C]">
                    {item.diet} · {item.meal_type}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-1 pl-6 text-xs text-[#5C6B73]">{item.description}</p>
                )}
              </label>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#1A252C]">2. Select Subscription Plan</h2>
          <div className="mt-3 space-y-3">
            {plans.map((plan) => (
              <label
                key={plan.id}
                className={`block cursor-pointer rounded-xl bg-white p-4 ring-1 transition ${
                  selectedPlanId === plan.id
                    ? "ring-2 ring-[#1E4D5C]"
                    : "ring-slate-200 hover:ring-[#4A8E9E]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="plan"
                      checked={selectedPlanId === plan.id}
                      onChange={() => setSelectedPlanId(plan.id)}
                      className="accent-[#1E4D5C]"
                    />
                    <span className="font-semibold text-[#1A252C]">{plan.name}</span>
                  </div>
                  <span className="font-bold text-[#1E4D5C]">
                    {formatPaise(plan.price_paise)}
                  </span>
                </div>
                <p className="mt-1 pl-6 text-xs text-[#5C6B73]">
                  {plan.duration_days} days · {plan.meals_per_day} meal/day
                </p>
              </label>
            ))}
          </div>

          <button
            onClick={handleProceed}
            disabled={!selectedPlanId || !selectedMenuId}
            className="mt-6 w-full rounded-xl bg-[#1E4D5C] py-3 text-sm font-semibold text-white hover:bg-[#163a45] disabled:opacity-50"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
