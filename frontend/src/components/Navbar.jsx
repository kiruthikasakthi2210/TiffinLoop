import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChefHat, Compass, LogIn, LogOut, Moon, ShoppingBag, Sun, User, Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-indigo-200 bg-indigo-50 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="no-underline">
          <h1 className="text-2xl font-extrabold tracking-tight">
            <span className="text-slate-900 dark:text-white">Tiffin</span>
            <span className="text-orange-500">Loop</span>
          </h1>
        </Link>

        <nav className="flex flex-wrap items-center gap-2.5 text-sm font-medium">
          {!user && (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-white hover:bg-indigo-700"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-slate-700 hover:bg-slate-100"
              >
                Register
              </Link>
            </>
          )}

          {user?.role === "CUSTOMER" && (
            <>
              <Link
                to="/customer"
                className="flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-600 hover:bg-orange-100"
              >
                <Compass className="h-4 w-4" />
                Explore Chefs
              </Link>
              <Link
                to="/customer/orders"
                className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-teal-700 hover:bg-teal-100"
              >
                <ShoppingBag className="h-4 w-4" />
                My Orders
              </Link>
              <Link
                to="/customer/wallet"
                className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-700 hover:bg-emerald-100"
              >
                <Wallet className="h-4 w-4" />
                Wallet
              </Link>
            </>
          )}

          {user?.role === "HOME_CHEF" && (
            <>
              <Link
                to="/chef"
                className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-teal-700 hover:bg-teal-100"
              >
                <ChefHat className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                to="/chef/menu"
                className="flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-600 hover:bg-orange-100"
              >
                Menu
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-2 pl-1">
              <span className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
                <User className="h-3.5 w-3.5" />
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                title="Logout"
                className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center justify-center rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400 dark:hover:bg-slate-800"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
