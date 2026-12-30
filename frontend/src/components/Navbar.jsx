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
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900 text-white shadow-sm dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="no-underline">
          <h1 className="text-2xl font-extrabold tracking-tight">
            <span className="text-white">Tiffin</span>
            <span className="text-orange-400">Loop</span>
          </h1>
        </Link>

        <nav className="flex flex-wrap items-center gap-2.5 text-sm font-medium">
          {!user && (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-white hover:bg-indigo-500"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-slate-200 hover:bg-slate-700"
              >
                Register
              </Link>
            </>
          )}

          {user?.role === "CUSTOMER" && (
            <>
              <Link
                to="/customer"
                className="flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/15 px-3 py-1.5 text-orange-300 hover:bg-orange-500/25"
              >
                <Compass className="h-4 w-4" />
                Explore Chefs
              </Link>
              <Link
                to="/customer/orders"
                className="flex items-center gap-1.5 rounded-lg border border-teal-500/30 bg-teal-500/15 px-3 py-1.5 text-teal-300 hover:bg-teal-500/25"
              >
                <ShoppingBag className="h-4 w-4" />
                My Orders
              </Link>
              <Link
                to="/customer/wallet"
                className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-emerald-300 hover:bg-emerald-500/25"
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
                className="flex items-center gap-1.5 rounded-lg border border-teal-500/30 bg-teal-500/15 px-3 py-1.5 text-teal-300 hover:bg-teal-500/25"
              >
                <ChefHat className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                to="/chef/menu"
                className="flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/15 px-3 py-1.5 text-orange-300 hover:bg-orange-500/25"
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
                className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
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
            className="flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-amber-400 hover:bg-slate-700"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
