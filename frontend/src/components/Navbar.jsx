import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ChefHat,
  Compass,
  LogOut,
  Moon,
  ShoppingBag,
  Sun,
  Wallet,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const SAMPLE_MENU = [
  {
    category: "Breakfast",
    items: [
      { name: "Idli & Sambar", price: "₹60" },
      { name: "Veg Mini Tiffin", price: "₹90" },
      { name: "Millet Dosa & Chutney", price: "₹85" },
    ],
  },
  {
    category: "Lunch",
    items: [
      { name: "Homestyle Chapati Curry", price: "₹120" },
      { name: "Curd Rice & Pickle", price: "₹80" },
      { name: "South Indian Veg Meals", price: "₹135" },
    ],
  },
  {
    category: "Dinner",
    items: [
      { name: "Phulka & Dal Tadka", price: "₹110" },
      { name: "Egg Curry & Chapati", price: "₹130" },
    ],
  },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user?.username ? user.username.slice(0, 2).toUpperCase() : "TL";

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E5A93C]/40 bg-[#FAF7F2] text-[#143326] shadow-xs dark:border-slate-800 dark:bg-[#0E1311] dark:text-[#FAF7F2]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-3">
          {/* Left: Menu Card Button + Stacked Logo */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-[#143326]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-[#FAF7F2] dark:hover:bg-slate-800"
            >
              <BookOpen className="h-4 w-4 text-[#0E7C7B] dark:text-[#E5A93C]" />
              Menu
            </button>

            <Link
              to="/"
              className="flex flex-col items-center justify-center gap-1 text-center no-underline"
            >
              <img
                src="/imagelogo.png.png"
                alt="TiffinLoop logo"
                className="h-10 w-10 shrink-0 rounded-full bg-[#FAF7F2] p-1 object-contain ring-2 ring-[#E5A93C]/60 shadow-sm"
              />
              <div className="flex flex-col items-center">
                <h1 className="font-display flex items-baseline gap-1 text-[20px] font-bold leading-[20px] tracking-[-0.5px]">
                  <span className="text-[#143326] dark:text-white">Tiffin</span>
                  <span className="text-[#0E7C7B] dark:text-[#2DD4BF]">Loop</span>
                </h1>
                <span className="text-[10px] font-semibold leading-[12px] tracking-[0.2px] text-[#5C6B73] dark:text-slate-400">
                  Hyperlocal Home Meals
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Auth-Gated Navigation Links */}
          {user && (
            <nav className="hidden items-center gap-4 text-xs font-semibold lg:flex">
              <Link to="/" className="transition hover:text-[#0E7C7B] dark:hover:text-[#E5A93C]">
                Home
              </Link>
              <Link
                to="/services"
                className="transition hover:text-[#0E7C7B] dark:hover:text-[#E5A93C]"
              >
                Services
              </Link>
              <Link
                to="/location"
                className="transition hover:text-[#0E7C7B] dark:hover:text-[#E5A93C]"
              >
                Location
              </Link>
              <Link to="/faq" className="transition hover:text-[#0E7C7B] dark:hover:text-[#E5A93C]">
                FAQ
              </Link>
              <Link to="/blog" className="transition hover:text-[#0E7C7B] dark:hover:text-[#E5A93C]">
                Blog
              </Link>
              <Link to="/about" className="transition hover:text-[#0E7C7B] dark:hover:text-[#E5A93C]">
                About
              </Link>
            </nav>
          )}

          {/* Right: Role Actions + Profile + Theme Toggle */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {!user && (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-[#143326]/20 bg-white px-4 py-1.5 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-[#143326] px-4 py-1.5 text-[#FAF7F2] transition hover:bg-[#1E4D5C] dark:bg-[#E5A93C] dark:text-[#143326]"
                >
                  Get Started
                </Link>
              </>
            )}

            {user?.role === "CUSTOMER" && (
              <>
                <Link
                  to="/customer"
                  className="flex items-center gap-1 rounded-full border border-[#143326]/20 bg-white px-3 py-1.5 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Compass className="h-3.5 w-3.5 text-[#0E7C7B]" />
                  Explore
                </Link>
                <Link
                  to="/customer/orders"
                  className="flex items-center gap-1 rounded-full border border-[#143326]/20 bg-white px-3 py-1.5 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#0E7C7B]" />
                  My Orders
                </Link>
                <Link
                  to="/customer/wallet"
                  className="flex items-center gap-1 rounded-full border border-[#143326]/20 bg-white px-3 py-1.5 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Wallet className="h-3.5 w-3.5 text-[#0E7C7B]" />
                  Credits
                </Link>
              </>
            )}

            {user?.role === "HOME_CHEF" && (
              <>
                <Link
                  to="/chef"
                  className="flex items-center gap-1 rounded-full border border-[#143326]/20 bg-white px-3 py-1.5 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <ChefHat className="h-3.5 w-3.5 text-[#0E7C7B]" />
                  Dashboard
                </Link>
                <Link
                  to="/chef/menu"
                  className="rounded-full border border-[#143326]/20 bg-white px-3 py-1.5 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  Daily Menu
                </Link>
              </>
            )}

            {user && (
              <div className="flex items-center gap-2 rounded-full border border-[#143326]/20 bg-white py-1 pl-1.5 pr-3 dark:border-slate-700 dark:bg-slate-900">
                <div className="font-display flex h-6 w-6 items-center justify-center rounded-full bg-[#143326] text-[10px] font-bold text-[#FAF7F2] dark:bg-[#E5A93C] dark:text-[#143326]">
                  {initials}
                </div>
                <span className="text-[#143326] dark:text-white">{user.username}</span>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="ml-1 text-[#5C6B73] transition hover:text-[#143326] dark:text-slate-400 dark:hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex items-center justify-center rounded-full border border-[#143326]/20 bg-white p-2 text-[#143326] transition hover:bg-[#E6F2F4] dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Sample Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-full flex-col bg-[#FAF7F2] p-6 text-[#143326] shadow-xl dark:bg-[#0E1311] dark:text-[#FAF7F2]">
            <div className="flex items-center justify-between border-b border-[#E5A93C]/40 pb-4 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold">Sample Tiffin Menu</h2>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg p-1 hover:bg-[#E6F2F4] dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-6 overflow-y-auto">
              {SAMPLE_MENU.map((group) => (
                <div key={group.category}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B] dark:text-[#E5A93C]">
                    {group.category}
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between rounded-xl border border-[#DCE5E9] bg-white px-3.5 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-900"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="font-bold text-[#143326] dark:text-[#E5A93C]">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
