import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { formatPaise } from "../../utils/money";

export default function CheckoutPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const planId = state?.planId;
  const menuItemId = state?.menuItemId;

  const [useCredits, setUseCredits] = useState(true);
  const [startDate, setStartDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [address, setAddress] = useState(user?.address || "");
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!planId) return;
    api
      .post("/checkout/quote/", { plan_id: planId, use_credits: useCredits })
      .then((res) => setQuote(res.data))
      .catch((err) => setError(err.response?.data?.detail || "Failed to load quote."));
  }, [planId, useCredits]);

  if (!planId || !menuItemId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center text-[#5C6B73]">
        No plan selected. Please choose a chef and plan first.
      </div>
    );
  }

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/checkout/start/", {
        plan_id: planId,
        menu_item_id: menuItemId,
        start_date: startDate,
        delivery_address: address,
        use_credits: useCredits,
      });

      if (data.status === "COMPLETED_WITH_CREDITS" || data.status === "COMPLETED_DEMO") {
        navigate("/customer/orders");
        return;
      }

      const options = {
        key: data.razorpay_key_id,
        amount: data.amount_paise,
        currency: "INR",
        name: "Tiffin Loop",
        description: quote?.plan_name || "Tiffin Subscription",
        order_id: data.razorpay_order_id,
        handler: async (response) => {
          try {
            await api.post("/checkout/verify/", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            navigate("/customer/orders");
          } catch (err) {
            setError(err.response?.data?.detail || "Payment verification failed.");
          }
        },
        theme: { color: "#1E4D5C" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.detail || "Checkout failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="rounded-2xl bg-[#FFFFFF] p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-2xl font-bold text-[#1A252C]">Checkout</h1>
        <p className="mt-1 text-sm text-[#5C6B73]">
          {state?.chefName} · {quote?.plan_name}
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleCheckout} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1A252C]">Start Date</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1A252C]">
              Delivery Address
            </label>
            <textarea
              required
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#E6F2F4] p-4">
            <span className="text-sm font-semibold text-[#1E4D5C]">
              Apply Meal Credits Wallet
            </span>
            <input
              type="checkbox"
              checked={useCredits}
              onChange={(e) => setUseCredits(e.target.checked)}
              className="h-4 w-4 accent-[#1E4D5C]"
            />
          </label>

          {quote && (
            <div className="space-y-2 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm">
              <div className="flex justify-between text-[#5C6B73]">
                <span>Plan Total</span>
                <span>{formatPaise(quote.total_paise)}</span>
              </div>
              <div className="flex justify-between text-[#0E7C7B]">
                <span>Meal Credits Applied</span>
                <span>- {formatPaise(quote.credits_used_paise)}</span>
              </div>
              <div className="flex justify-between border-t border-sky-200 pt-2 text-base font-bold text-[#1A252C]">
                <span>Payable Now</span>
                <span className="text-sky-700">{formatPaise(quote.payable_paise)}</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !quote}
            className="w-full rounded-xl bg-[#0EA5E9] py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-600 disabled:opacity-60"
          >
            {submitting
              ? "Processing..."
              : quote?.payable_paise === 0
              ? "Confirm with Meal Credits"
              : `Pay ${formatPaise(quote?.payable_paise)}`}
          </button>

          <div className="pt-2 text-center">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#5C6B73]">
              Secured payment options
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#1A73E8]">
                GPay
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#5F259F]">
                PhonePe
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#00BAF2]">
                Paytm
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#1E4D5C]">
                UPI
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#1A1F71]">
                Visa / Mastercard
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#072654]">
                Razorpay
              </span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
