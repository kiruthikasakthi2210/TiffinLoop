import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import api from "../../api/axios";
import { formatPaise } from "../../utils/money";

export default function ChefMenuManagePage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    diet: "VEG",
    meal_type: "LUNCH",
    price_paise: 12000,
  });
  const [error, setError] = useState("");

  const fetchMenu = async () => {
    try {
      const { data } = await api.get("/chef/menu/");
      setItems(data.results || data);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not load menu.");
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/chef/menu/", form);
      setForm({ name: "", description: "", diet: "VEG", meal_type: "LUNCH", price_paise: 12000 });
      fetchMenu();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to add dish.");
    }
  };

  const handleToggleSoldOut = async (item) => {
    const currentAvail = item.today_availability?.is_available ?? true;
    await api.post(`/chef/menu/${item.id}/availability/`, {
      is_available: !currentAvail,
    });
    fetchMenu();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-[#1A252C]">Daily Menu Management</h1>
      {error && (
        <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <form
        onSubmit={handleAdd}
        className="mt-6 grid gap-3 rounded-2xl bg-white p-6 ring-1 ring-slate-200 md:grid-cols-5"
      >
        <input
          placeholder="Dish Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={form.diet}
          onChange={(e) => setForm({ ...form, diet: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="VEG">Veg</option>
          <option value="NON_VEG">Non-Veg</option>
          <option value="EGG">Egg</option>
        </select>
        <select
          value={form.meal_type}
          onChange={(e) => setForm({ ...form, meal_type: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="BREAKFAST">Breakfast</option>
          <option value="LUNCH">Lunch</option>
          <option value="DINNER">Dinner</option>
        </select>
        <input
          type="number"
          placeholder="Price (paise)"
          required
          value={form.price_paise}
          onChange={(e) => setForm({ ...form, price_paise: Number(e.target.value) })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-1 rounded-lg bg-[#1E4D5C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#163a45]"
        >
          <Plus className="h-4 w-4" />
          Add Dish
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {items.map((item) => {
          const isAvail = item.today_availability?.is_available ?? true;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl bg-white p-5 ring-1 ring-slate-200"
            >
              <div>
                <h3 className="font-bold text-[#1A252C]">{item.name}</h3>
                <p className="text-xs text-[#5C6B73]">
                  {item.diet} · {item.meal_type} · {formatPaise(item.price_paise)}
                </p>
              </div>
              <button
                onClick={() => handleToggleSoldOut(item)}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${
                  isAvail
                    ? "bg-[#E6F2F4] text-[#1E4D5C]"
                    : "bg-slate-200 text-[#5C6B73]"
                }`}
              >
                {isAvail ? "Available Today" : "Sold Out"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
