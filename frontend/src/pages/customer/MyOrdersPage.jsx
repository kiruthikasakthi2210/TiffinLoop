import { useEffect, useState } from "react";
import { PauseCircle, Star } from "lucide-react";
import api from "../../api/axios";
import { formatPaise } from "../../utils/money";

const STATUS_STEPS = ["SCHEDULED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];

const STATUS_BADGE = {
  DELIVERED: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  SKIPPED: "bg-amber-50 text-amber-700 border border-amber-200",
  CANCELLED: "bg-rose-50 text-rose-700 border border-rose-200",
  SCHEDULED: "bg-sky-50 text-sky-700 border border-sky-200",
  PREPARING: "bg-sky-50 text-sky-700 border border-sky-200",
  OUT_FOR_DELIVERY: "bg-sky-50 text-sky-700 border border-sky-200",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [reviewOrder, setReviewOrder] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders/");
      setOrders(data.results || data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handlePause = async (orderId) => {
    setMessage("");
    try {
      await api.post(`/orders/${orderId}/pause/`);
      setMessage("Meal paused! Credit added to your Meal Credits Wallet.");
      fetchOrders();
    } catch (err) {
      setMessage(err.response?.data?.detail || "Could not pause this meal.");
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewOrder) return;
    try {
      await api.post(`/orders/${reviewOrder.id}/review/`, { rating, comment });
      setReviewOrder(null);
      setComment("");
      fetchOrders();
    } catch (err) {
      setMessage(err.response?.data?.detail || "Failed to submit review.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-[#1A252C]">My Orders & Live Tracker</h1>
      <p className="text-sm text-[#5C6B73]">
        Track your daily tiffins or pause upcoming meals before 9 PM IST.
      </p>

      {message && (
        <div className="mt-4 rounded-xl bg-[#E6F2F4] p-3 text-sm font-medium text-[#1E4D5C]">
          {message}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-[#5C6B73]">Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-white p-10 text-center text-[#5C6B73] ring-1 ring-slate-200">
          You have no orders yet.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => {
            const stepIndex = STATUS_STEPS.indexOf(order.status);
            return (
              <div
                key={order.id}
                className="rounded-2xl bg-[#FFFFFF] p-6 shadow-sm ring-1 ring-slate-200"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#4A8E9E]">
                      {order.delivery_date} · {order.menu_item_meal_type}
                    </span>
                    <h2 className="text-lg font-bold text-[#1A252C]">
                      {order.menu_item_name}
                    </h2>
                    <p className="text-sm text-[#5C6B73]">
                      {order.chef_name} · {formatPaise(order.amount_paise)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        STATUS_BADGE[order.status] ||
                        "border border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {order.status}
                    </span>

                    {order.status === "SCHEDULED" && (
                      <button
                        onClick={() => handlePause(order.id)}
                        className="flex items-center gap-1 rounded-lg border border-[#1E4D5C] px-3 py-1.5 text-xs font-semibold text-[#1E4D5C] hover:bg-[#E6F2F4]"
                      >
                        <PauseCircle className="h-4 w-4" />
                        Pause Meal
                      </button>
                    )}

                    {order.status === "DELIVERED" && !order.has_review && (
                      <button
                        onClick={() => setReviewOrder(order)}
                        className="flex items-center gap-1 rounded-lg bg-[#1E4D5C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a45]"
                      >
                        <Star className="h-3.5 w-3.5" />
                        Review
                      </button>
                    )}
                  </div>
                </div>

                {stepIndex >= 0 && (
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {STATUS_STEPS.map((step, idx) => (
                      <div
                        key={step}
                        className={`rounded-lg py-1.5 text-center text-[11px] font-semibold ${
                          idx <= stepIndex
                            ? "bg-[#1E4D5C] text-white"
                            : "bg-[#F8FAFB] text-[#5C6B73]"
                        }`}
                      >
                        {step.replaceAll("_", " ")}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {reviewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="text-lg font-bold text-[#1A252C]">
              Review {reviewOrder.menu_item_name}
            </h3>
            <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1A252C]">Rating (1-5)</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A252C]">Comment</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReviewOrder(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-[#5C6B73]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1E4D5C] px-4 py-2 text-sm font-semibold text-white"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
