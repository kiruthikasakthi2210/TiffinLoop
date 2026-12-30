import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { formatPaise } from "../../utils/money";

const PAYMENT_METHODS = [
  {
    id: "gpay",
    name: "Google Pay",
    short: "GPay",
    selectedClass: "border-[#4285F4] ring-2 ring-[#4285F4]/25 bg-blue-50/40 dark:bg-slate-800",
    buttonClass: "bg-[#1A73E8] hover:bg-[#1557B0]",
    badge: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    ),
  },
  {
    id: "phonepe",
    name: "PhonePe",
    short: "PhonePe",
    selectedClass: "border-[#5F259F] ring-2 ring-[#5F259F]/25 bg-purple-50/40 dark:bg-slate-800",
    buttonClass: "bg-[#5F259F] hover:bg-[#4a1c7c]",
    badge: (
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5F259F] text-[11px] font-bold text-white">
        Pe
      </span>
    ),
  },
  {
    id: "paytm",
    name: "Paytm",
    short: "Paytm",
    selectedClass: "border-[#00BAF2] ring-2 ring-[#00BAF2]/25 bg-sky-50/40 dark:bg-slate-800",
    buttonClass: "bg-[#002E6E] hover:bg-[#001f4d]",
    badge: (
      <span className="text-xs font-extrabold tracking-tight">
        <span className="text-[#002E6E] dark:text-white">Pay</span>
        <span className="text-[#00BAF2]">tm</span>
      </span>
    ),
  },
  {
    id: "upi",
    name: "UPI",
    short: "UPI",
    selectedClass: "border-[#F37920] ring-2 ring-[#F37920]/25 bg-orange-50/40 dark:bg-slate-800",
    buttonClass: "bg-[#097939] hover:bg-[#075e2c]",
    badge: (
      <span className="text-xs font-extrabold">
        <span className="text-[#F37920]">U</span>
        <span className="text-[#097939]">PI</span>
      </span>
    ),
  },
  {
    id: "card",
    name: "Visa / Mastercard",
    short: "Card",
    selectedClass: "border-[#1A1F71] ring-2 ring-[#1A1F71]/25 bg-indigo-50/40 dark:bg-slate-800",
    buttonClass: "bg-[#1A1F71] hover:bg-[#121652]",
    badge: (
      <div className="flex items-center gap-1">
        <span className="text-[10px] font-black italic text-[#1A1F71] dark:text-indigo-300">VISA</span>
        <svg viewBox="0 0 24 16" className="h-4 w-6" aria-hidden="true">
          <circle cx="9" cy="8" r="6" fill="#EB001B" />
          <circle cx="15" cy="8" r="6" fill="#F79E1B" fillOpacity="0.85" />
        </svg>
      </div>
    ),
  },
  {
    id: "razorpay",
    name: "Razorpay",
    short: "Razorpay",
    selectedClass: "border-[#3395FF] ring-2 ring-[#3395FF]/25 bg-sky-50/40 dark:bg-slate-800",
    buttonClass: "bg-[#072654] hover:bg-[#0a3678]",
    badge: (
      <span className="text-xs font-extrabold text-[#072654] dark:text-[#3395FF]">
        Razor<span className="text-[#3395FF]">pay</span>
      </span>
    ),
  },
];

export default function CheckoutPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const planId = state?.planId;
  const menuItemId = state?.menuItemId;

  const [useCredits, setUseCredits] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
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
      <div className="mx-auto max-w-lg px-4 py-16 text-center text-[#5C6B73] dark:text-slate-400">
        No plan selected. Please choose a chef and plan first.
      </div>
    );
  }

  const activeMethod = PAYMENT_METHODS.find((m) => m.id === selectedMethod) || PAYMENT_METHODS[0];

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
    <div className="mx-auto max-w-xl px-4 py-10">
      <div className="rounded-2xl border border-[#DCE5E9] bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-bold text-[#1A252C] dark:text-white">
          Checkout & Payment
        </h1>
        <p className="mt-1 text-sm text-[#5C6B73] dark:text-slate-300">
          {state?.chefName} · {quote?.plan_name}
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleCheckout} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#1A252C] dark:text-slate-200">
                Start Date
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] px-3 py-2 text-sm text-[#1A252C] focus:border-[#1E4D5C] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#DCE5E9] bg-[#E6F2F4] px-4 py-2 dark:border-slate-700 dark:bg-slate-800">
              <span className="text-xs font-semibold text-[#1E4D5C] dark:text-[#2DD4BF]">
                Apply Meal Credits
              </span>
              <input
                type="checkbox"
                checked={useCredits}
                onChange={(e) => setUseCredits(e.target.checked)}
                className="h-4 w-4 accent-[#1E4D5C]"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A252C] dark:text-slate-200">
              Delivery Address
            </label>
            <textarea
              required
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] px-3 py-2 text-sm text-[#1A252C] focus:border-[#1E4D5C] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {quote && (
            <div className="space-y-2 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm dark:border-slate-700 dark:bg-slate-800/70">
              <div className="flex justify-between text-[#5C6B73] dark:text-slate-300">
                <span>Plan Total</span>
                <span>{formatPaise(quote.total_paise)}</span>
              </div>
              <div className="flex justify-between text-[#0E7C7B] dark:text-[#2DD4BF]">
                <span>Meal Credits Applied</span>
                <span>- {formatPaise(quote.credits_used_paise)}</span>
              </div>
              <div className="flex justify-between border-t border-sky-200 pt-2 text-base font-bold text-[#1A252C] dark:border-slate-700 dark:text-white">
                <span>Payable Now</span>
                <span className="text-sky-700 dark:text-sky-400">
                  {formatPaise(quote.payable_paise)}
                </span>
              </div>
            </div>
          )}

          {quote?.payable_paise > 0 && (
            <div className="space-y-3 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6B73] dark:text-slate-400">
                Select Payment Method
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {PAYMENT_METHODS.map((method) => {
                  const isSelected = selectedMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setSelectedMethod(method.id)}
                      className={`relative flex items-center justify-between rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? method.selectedClass
                          : "border-[#DCE5E9] bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {method.badge}
                        <span className="text-xs font-semibold text-[#1A252C] dark:text-white">
                          {method.short}
                        </span>
                      </div>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#1E4D5C] dark:text-[#2DD4BF]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {["gpay", "phonepe", "paytm", "upi"].includes(selectedMethod) && (
                <div>
                  <input
                    type="text"
                    placeholder={`Enter ${activeMethod.short} UPI ID (optional for demo)`}
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] px-3.5 py-2 text-xs text-[#1A252C] focus:border-[#1E4D5C] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              )}

              {selectedMethod === "card" && (
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Card Number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="col-span-3 rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] px-3.5 py-2 text-xs text-[#1A252C] focus:border-[#1E4D5C] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:col-span-1"
                  />
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] px-3.5 py-2 text-xs text-[#1A252C] focus:border-[#1E4D5C] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] px-3.5 py-2 text-xs text-[#1A252C] focus:border-[#1E4D5C] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !quote}
            className={`w-full rounded-xl py-3 text-sm font-semibold text-white shadow-xs transition disabled:opacity-60 ${
              quote?.payable_paise === 0
                ? "bg-[#1E4D5C] hover:bg-[#163a45]"
                : activeMethod.buttonClass
            }`}
          >
            {submitting
              ? "Processing..."
              : quote?.payable_paise === 0
              ? "Confirm with Meal Credits"
              : `Pay ${formatPaise(quote?.payable_paise)} via ${activeMethod.name}`}
          </button>
        </form>
      </div>
    </div>
  );
}
