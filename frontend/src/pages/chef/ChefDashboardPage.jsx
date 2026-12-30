import { useEffect, useState } from "react";
import api from "../../api/axios";

const NEXT_STATUS = {
  SCHEDULED: { next: "PREPARING", label: "Start Preparing" },
  PREPARING: { next: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
  OUT_FOR_DELIVERY: { next: "DELIVERED", label: "Mark Delivered" },
};

export default function ChefDashboardPage() {
  const [summary, setSummary] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [sumRes, ordRes] = await Promise.all([
        api.get("/chef/dashboard/summary/"),
        api.get("/chef/orders/"),
      ]);
      setSummary(sumRes.data);
      setOrders(ordRes.data.results || ordRes.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load dashboard. Ensure your chef profile is verified."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusUpdate = async (orderId, nextStatus) => {
    try {
      await api.patch(`/chef/orders/${orderId}/status/`, { status: nextStatus });
      loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Status update failed.");
    }
  };

  const totalMeals =
    summary?.by_diet?.reduce((acc, item) => acc + (item.total_portions || 0), 0) || 0;

  return (
    <div>
      <section className="border-b border-orange-100 bg-gradient-to-r from-orange-50 via-amber-50/70 to-teal-50 px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-extrabold text-slate-900">Home-Chef Kitchen Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Today&apos;s cooking summary and live order dispatch.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-8">

      {error && (
        <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <div className="py-12 text-center text-[#5C6B73]">Loading dashboard...</div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200 border-l-4 border-l-sky-500 bg-white p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Total Meals to Cook
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{totalMeals}</p>
            </div>

            {summary?.by_diet?.map((d) => (
              <div
                key={d.menu_item__diet}
                className="rounded-lg border border-slate-200 border-l-4 border-l-emerald-500 bg-white p-5"
              >
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {d.menu_item__diet} Meals
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {d.total_portions}
                </p>
              </div>
            ))}

            <div className="rounded-lg border border-slate-200 border-l-4 border-l-amber-500 bg-white p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Skipped Today
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {summary?.skipped_count || 0}
              </p>
            </div>
          </div>

          <h2 className="mt-8 text-lg font-bold text-[#1A252C]">Today&apos;s Orders</h2>
          <div className="mt-3 space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#5C6B73] ring-1 ring-slate-200">
                No orders scheduled for today.
              </div>
            ) : (
              orders.map((order) => {
                const action = NEXT_STATUS[order.status];
                return (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200"
                  >
                    <div>
                      <p className="font-bold text-[#1A252C]">
                        {order.menu_item_name} × {order.quantity}
                      </p>
                      <p className="text-xs text-[#5C6B73]">
                        Customer: {order.customer_name} · {order.delivery_address}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#E6F2F4] px-3 py-1 text-xs font-semibold text-[#1E4D5C]">
                        {order.status}
                      </span>
                      {action && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, action.next)}
                          className="rounded-lg bg-[#1E4D5C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a45]"
                        >
                          {action.label}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
      </div>
    </div>
  );
}
