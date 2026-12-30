import { Link } from "react-router-dom";
import { Clock, ShieldCheck, Truck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function WelcomePage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-2xl border border-[#DCE5E9] bg-[#FFFFFF] p-8 text-center shadow-sm">
        <span className="inline-block rounded-full bg-[#E6F2F4] px-3.5 py-1 text-xs font-semibold text-[#1E4D5C]">
          Hyperlocal Home-Meal Subscriptions
        </span>

        <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#1A252C]">
          Tiffin <span className="text-[#0E7C7B]">Loop</span>
        </h1>
        <p className="mt-2 text-sm text-[#5C6B73]">
          Freshly cooked homestyle tiffins from verified neighborhood chefs, with smart 9 PM pause credits.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-2.5 text-left">
          <div className="rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] p-3">
            <ShieldCheck className="h-4 w-4 text-[#0E7C7B]" />
            <p className="mt-1.5 text-xs font-semibold text-[#1A252C]">Verified Kitchens</p>
          </div>
          <div className="rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] p-3">
            <Clock className="h-4 w-4 text-[#0E7C7B]" />
            <p className="mt-1.5 text-xs font-semibold text-[#1A252C]">9 PM Pause Rule</p>
          </div>
          <div className="rounded-xl border border-[#DCE5E9] bg-[#F8FAFB] p-3">
            <Truck className="h-4 w-4 text-[#0E7C7B]" />
            <p className="mt-1.5 text-xs font-semibold text-[#1A252C]">Live Tracking</p>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          {user ? (
            <Link
              to={user.role === "HOME_CHEF" ? "/chef" : "/customer"}
              className="w-full rounded-full bg-[#1E4D5C] py-3 text-sm font-semibold text-white transition hover:bg-[#163a45]"
            >
              Go to Dashboard →
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="w-full rounded-full bg-[#1E4D5C] py-3 text-sm font-semibold text-white transition hover:bg-[#163a45]"
              >
                Get Started →
              </Link>
              <Link
                to="/login"
                className="w-full rounded-full border border-[#DCE5E9] bg-[#F1F5F7] py-2.5 text-sm font-semibold text-[#1A252C] transition hover:bg-[#E6F2F4]"
              >
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
