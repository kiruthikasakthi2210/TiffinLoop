import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Compass, LogOut, ShoppingBag, User, Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [quickOpen, setQuickOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate("/login");
  };

  const initials = user?.username ? user.username.slice(0, 2).toUpperCase() : "TL";

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5A93C]/40 bg-[#FAF7F2] text-[#143326] shadow-xs">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-3">
        {/* Stacked Logo */}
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
              <span className="text-[#143326]">Tiffin</span>
              <span className="text-[#0E7C7B]">Loop</span>
            </h1>
            <span className="text-[10px] font-semibold leading-[12px] tracking-[0.2px] text-[#5C6B73]">
              Hyperlocal Home Meals
            </span>
          </div>
        </Link>

        {/* Center Navigation Links (Always Visible, h2-sized) */}
        <nav className="hidden items-center gap-5 lg:flex">
          <Link to="/" className="text-lg font-bold text-[#143326] transition hover:text-[#0E7C7B]">
            Home
          </Link>
          <Link
            to="/services"
            className="text-lg font-bold text-[#143326] transition hover:text-[#0E7C7B]"
          >
            Services
          </Link>
          <Link
            to="/location"
            className="text-lg font-bold text-[#143326] transition hover:text-[#0E7C7B]"
          >
            Location
          </Link>
          <Link to="/faq" className="text-lg font-bold text-[#143326] transition hover:text-[#0E7C7B]">
            FAQ
          </Link>
          <Link to="/blog" className="text-lg font-bold text-[#143326] transition hover:text-[#0E7C7B]">
            Blog
          </Link>
          <Link
            to="/about"
            className="text-lg font-bold text-[#143326] transition hover:text-[#0E7C7B]"
          >
            About
          </Link>
        </nav>

        {/* Right: Combined Quick Menu Dropdown + Auth/Profile Dropdown */}
        <div className="flex items-center gap-2.5 text-xs font-semibold">
          {user && (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setQuickOpen((o) => !o);
                  setProfileOpen(false);
                }}
                className="flex items-center gap-1.5 rounded-full border border-[#143326]/20 bg-white px-4 py-2 text-[#143326] transition hover:bg-[#E6F2F4]"
              >
                Quick Menu
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {quickOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl border border-[#DCE5E9] bg-white py-1.5 shadow-lg">
                  {user.role === "CUSTOMER" ? (
                    <>
                      <Link
                        to="/customer"
                        onClick={() => setQuickOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-[#143326] hover:bg-[#FAF7F2]"
                      >
                        <Compass className="h-3.5 w-3.5 text-[#0E7C7B]" />
                        Explore
                      </Link>
                      <Link
                        to="/customer/orders"
                        onClick={() => setQuickOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-[#143326] hover:bg-[#FAF7F2]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#0E7C7B]" />
                        My Orders
                      </Link>
                      <Link
                        to="/customer/wallet"
                        onClick={() => setQuickOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-[#143326] hover:bg-[#FAF7F2]"
                      >
                        <Wallet className="h-3.5 w-3.5 text-[#0E7C7B]" />
                        Credits
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/chef"
                        onClick={() => setQuickOpen(false)}
                        className="block px-4 py-2 text-xs text-[#143326] hover:bg-[#FAF7F2]"
                      >
                        Kitchen Dashboard
                      </Link>
                      <Link
                        to="/chef/menu"
                        onClick={() => setQuickOpen(false)}
                        className="block px-4 py-2 text-xs text-[#143326] hover:bg-[#FAF7F2]"
                      >
                        Daily Menu
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {!user ? (
            <>
              <Link
                to="/login"
                className="rounded-full border border-[#143326]/20 bg-white px-4 py-2 text-[#143326] transition hover:bg-[#E6F2F4]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#143326] px-4 py-2 text-[#FAF7F2] transition hover:bg-[#1E4D5C]"
              >
                Get Started
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setQuickOpen(false);
                }}
                title="Account"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#143326] text-xs font-bold text-[#FAF7F2] ring-2 ring-[#E5A93C]/60"
              >
                {initials || <User className="h-4 w-4" />}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl border border-[#DCE5E9] bg-white py-2 shadow-lg">
                  <div className="border-b border-[#DCE5E9] px-4 pb-2 text-xs font-bold text-[#143326]">
                    {user.username}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-2 px-4 py-2 text-left text-xs text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
