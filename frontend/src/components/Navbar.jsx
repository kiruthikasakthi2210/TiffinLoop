import { Link, useNavigate } from "react-router-dom";
import { ChefHat, LogOut, ShoppingBag, UtensilsCrossed, Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "TL";

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE5E9] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-y-3 px-6 py-3.5">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F2F4] text-[#1E4D5C]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <rect x="5" y="6" width="14" height="5" rx="1.5" />
              <rect x="5" y="11" width="14" height="5" rx="1.5" />
              <path d="M5 16v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="font-display flex items-baseline gap-1 text-[22px] font-bold leading-[22px] tracking-[-0.55px]">
              <span className="text-[#162447]">Tiffin</span>
              <span className="text-[#0E7C7B]">Loop</span>
            </div>
            <span className="text-[12px] font-semibold leading-[14px] tracking-[0.2px] text-[#5C6B73]">
              Hyperlocal Home Meals
            </span>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          {!user && (
            <>
              <Link
                to="/login"
                className="rounded-full border border-[#DCE5E9] bg-[#F1F5F7] px-4 py-2 text-[#1A252C] transition hover:bg-[#E6F2F4] hover:text-[#1E4D5C]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#1E4D5C] px-5 py-2 text-white transition hover:bg-[#163a45]"
              >
                Get Started
              </Link>
            </>
          )}

          {user?.role === "CUSTOMER" && (
            <>
              <Link
                to="/customer"
                className="rounded-full border border-[#DCE5E9] bg-[#F1F5F7] px-3.5 py-1.5 text-[#1A252C] transition hover:bg-[#E6F2F4] hover:text-[#1E4D5C]"
              >
                Explore Chefs
              </Link>
              <Link
                to="/customer/orders"
                className="flex items-center gap-1.5 rounded-full bg-[#E6F2F4] px-3.5 py-1.5 text-[#1E4D5C] transition hover:bg-[#d5eaee]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                My Orders
              </Link>
              <Link
                to="/customer/wallet"
                className="flex items-center gap-1.5 rounded-full border border-[#DCE5E9] bg-[#F1F5F7] px-3.5 py-1.5 text-[#1A252C] transition hover:bg-[#E6F2F4] hover:text-[#1E4D5C]"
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
                className="flex items-center gap-1.5 rounded-full bg-[#E6F2F4] px-3.5 py-1.5 text-[#1E4D5C] transition hover:bg-[#d5eaee]"
              >
                <ChefHat className="h-3.5 w-3.5" />
                Kitchen Dashboard
              </Link>
              <Link
                to="/chef/menu"
                className="rounded-full border border-[#DCE5E9] bg-[#F1F5F7] px-3.5 py-1.5 text-[#1A252C] transition hover:bg-[#E6F2F4] hover:text-[#1E4D5C]"
              >
                Menu
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-2 rounded-full border border-[#DCE5E9] bg-[#F1F5F7] py-1 pl-1.5 pr-3">
              <div className="font-display flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4D5C] text-[11px] font-bold text-white">
                {initials}
              </div>
              <span className="text-[#1A252C]">{user.username}</span>
              <button
                onClick={handleLogout}
                title="Logout"
                className="ml-1 text-[#5C6B73] transition hover:text-[#1E4D5C]"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
