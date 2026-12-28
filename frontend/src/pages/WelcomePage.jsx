import { Link } from "react-router-dom";
import { ChefHat, Clock, ShieldCheck, UtensilsCrossed } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function WelcomePage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-2xl bg-[#FFFFFF] p-8 shadow-sm ring-1 ring-slate-200 md:p-12">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#E6F2F4] px-3 py-1 text-xs font-semibold text-[#1E4D5C]">
            Fresh Home-Cooked Tiffins
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1A252C] md:text-5xl">
            Wholesome home meals, delivered on your schedule.
          </h1>
          <p className="mt-4 text-lg text-[#5C6B73]">
            Subscribe to verified neighborhood home chefs. Pause any meal before 9 PM and
            carry forward your credits automatically.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {user ? (
              <Link
                to={user.role === "HOME_CHEF" ? "/chef" : "/customer"}
                className="rounded-xl bg-[#1E4D5C] px-6 py-3 font-semibold text-white hover:bg-[#163a45]"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="rounded-xl bg-[#1E4D5C] px-6 py-3 font-semibold text-white hover:bg-[#163a45]"
                >
                  Start a Tiffin Plan
                </Link>
                <Link
                  to="/login"
                  className="rounded-xl border border-[#1E4D5C] px-6 py-3 font-semibold text-[#1E4D5C] hover:bg-[#E6F2F4]"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-[#F8FAFB] p-5">
            <ShieldCheck className="h-6 w-6 text-[#1E4D5C]" />
            <h3 className="mt-3 font-semibold text-[#1A252C]">Verified Home Kitchens</h3>
            <p className="mt-1 text-sm text-[#5C6B73]">
              Every home chef is verified with FSSAI details and hyperlocal pincode service.
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFB] p-5">
            <Clock className="h-6 w-6 text-[#1E4D5C]" />
            <h3 className="mt-3 font-semibold text-[#1A252C]">Flexible 9 PM Pause</h3>
            <p className="mt-1 text-sm text-[#5C6B73]">
              Skip tomorrow&apos;s meal before 9 PM IST and get instant Meal Credits.
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFB] p-5">
            <ChefHat className="h-6 w-6 text-[#1E4D5C]" />
            <h3 className="mt-3 font-semibold text-[#1A252C]">Cooked Fresh Daily</h3>
            <p className="mt-1 text-sm text-[#5C6B73]">
              Track your meal live from Preparing to Out for Delivery and Delivered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
