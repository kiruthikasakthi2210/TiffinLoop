import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function WelcomePage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-lg border border-gray-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Home-cooked tiffins, delivered daily.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-gray-600 dark:text-slate-300">
          Subscribe to verified neighborhood home chefs. Pause any meal before 9 PM IST
          and carry forward your credits automatically.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {user ? (
            <Link
              to={user.role === "HOME_CHEF" ? "/chef" : "/customer"}
              className="rounded-md bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="rounded-md bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Sign In
              </Link>
            </>
          )}
        </div>

        <div className="mt-10 grid gap-4 border-t border-gray-200 pt-8 md:grid-cols-3">
          <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
            <h3 className="font-semibold text-gray-900">Verified Home Kitchens</h3>
            <p className="mt-1 text-sm text-gray-600">
              Every home chef is verified with FSSAI details and hyperlocal pincode service.
            </p>
          </div>
          <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
            <h3 className="font-semibold text-gray-900">9 PM Meal Pause</h3>
            <p className="mt-1 text-sm text-gray-600">
              Skip tomorrow&apos;s meal before 9 PM IST and receive instant Meal Credits.
            </p>
          </div>
          <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
            <h3 className="font-semibold text-gray-900">Live Order Tracking</h3>
            <p className="mt-1 text-sm text-gray-600">
              Track your daily tiffin from Preparing to Out for Delivery and Delivered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
