import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChefHat, Compass, LogOut, Moon, ShoppingBag, Sun, Wallet } from "lucide-react";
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

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "TL";

  return (
    <header className="sticky top-0 z-30 border-b border-[#1f3a2e] bg-[#14261E] text-white shadow-sm dark:border-slate-800 dark:bg-[#0D1411]">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-y-3 px-6 py-3.5">
        <Link to="/" className="flex flex-col items-center justify-center gap-1 text-center no-underline">
          <img
            src="/imagelogo.png.png"
            alt="TiffinLoop logo"
            className="h-10 w-10 shrink-0 rounded-full bg-[#FAF7F2] p-1 object-contain ring-2 ring-[#E5A93C]/60 shadow-sm"
          />
          <div className="flex flex-col items-center">
            <h1 className="font-display flex items-baseline gap-1 text-[22px] font-bold leading-[22px] tracking-[-0.55px]">
              <span className="text-white">Tiffin</span>
              <span className="text-[#2DD4BF]">Loop</span>
            </h1>
            <span className="text-[11px] font-semibold leading-[14px] tracking-[0.2px] text-slate-300">
              Hyperlocal Home Meals
            </span>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          {!user && (
            <>
              <Link
                to="/login"
                className="rounded-full border border-[#244738] bg-[#0B1914] px-4 py-2 text-white transition hover:bg-[#1E4D5C]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#1E4D5C] px-5 py-2 text-white transition hover:bg-[#276376]"
              >
                Get Started
              </Link>
            </>
          )}

          {user?.role === "CUSTOMER" && (
            <>
              <Link
                to="/customer"
                className="flex items-center gap-1.5 rounded-full border border-[#244738] bg-[#0B1914] px-3.5 py-1.5 text-white transition hover:bg-[#1E4D5C]"
              >
                <Compass className="h-3.5 w-3.5 text-[#2DD4BF]" />
                Explore Chefs
              </Link>
              <Link
                to="/customer/orders"
                className="flex items-center gap-1.5 rounded-full border border-[#244738] bg-[#0B1914] px-3.5 py-1.5 text-white transition hover:bg-[#1E4D5C]"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#2DD4BF]" />
                My Orders
              </Link>
              <Link
                to="/customer/wallet"
                className="flex items-center gap-1.5 rounded-full border border-[#244738] bg-[#0B1914] px-3.5 py-1.5 text-white transition hover:bg-[#1E4D5C]"
              >
                <Wallet className="h-3.5 w-3.5 text-[#2DD4BF]" />
                Credits
              </Link>
            </>
          )}

          {user?.role === "HOME_CHEF" && (
            <>
              <Link
                to="/chef"
                className="flex items-center gap-1.5 rounded-full border border-[#244738] bg-[#0B1914] px-3.5 py-1.5 text-white transition hover:bg-[#1E4D5C]"
              >
                <ChefHat className="h-3.5 w-3.5 text-[#2DD4BF]" />
                Kitchen Dashboard
              </Link>
              <Link
                to="/chef/menu"
                className="rounded-full border border-[#244738] bg-[#0B1914] px-3.5 py-1.5 text-white transition hover:bg-[#1E4D5C]"
              >
                Daily Menu
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-2 rounded-full border border-[#244738] bg-[#0B1914] py-1 pl-1.5 pr-3">
              <div className="font-display flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4D5C] text-[11px] font-bold text-white">
                {initials}
              </div>
              <span className="text-white">{user.username}</span>
              <button
                onClick={handleLogout}
                title="Logout"
                className="ml-1 text-slate-300 transition hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center justify-center rounded-full border border-[#244738] bg-[#0B1914] p-2 text-amber-300 transition hover:bg-[#1E4D5C]"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
