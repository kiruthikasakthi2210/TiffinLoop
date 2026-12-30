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
    <header className="sticky top-0 z-30 border-b border-[#1f4736] bg-[#143326] text-[#FAF7F2]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <Link to="/" className="no-underline">
          <h1 className="font-editorial text-2xl font-bold tracking-tight">
            <span className="text-[#FAF7F2]">Tiffin</span>
            <span className="text-[#E5A93C]">Loop</span>
          </h1>
        </Link>

        <nav className="flex flex-wrap items-center gap-2.5 text-sm font-medium">
          {!user && (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 rounded-md bg-[#E5A93C] px-4 py-1.5 font-semibold text-[#143326] transition hover:bg-[#d69b2f]"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md border border-[#2c5e49] px-3.5 py-1.5 text-[#FAF7F2] transition hover:bg-[#1c4433]"
              >
                Register
              </Link>
            </>
          )}

          {user?.role === "CUSTOMER" && (
            <>
              <Link
                to="/customer"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[#FAF7F2] transition hover:bg-[#1c4433] hover:text-[#E5A93C]"
              >
                <Compass className="h-4 w-4 text-[#E5A93C]" />
                Explore Chefs
              </Link>
              <Link
                to="/customer/orders"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[#FAF7F2] transition hover:bg-[#1c4433] hover:text-[#E5A93C]"
              >
                <ShoppingBag className="h-4 w-4 text-[#E5A93C]" />
                My Orders
              </Link>
              <Link
                to="/customer/wallet"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[#FAF7F2] transition hover:bg-[#1c4433] hover:text-[#E5A93C]"
              >
                <Wallet className="h-4 w-4 text-[#E5A93C]" />
                Wallet
              </Link>
            </>
          )}

          {user?.role === "HOME_CHEF" && (
            <>
              <Link
                to="/chef"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[#FAF7F2] transition hover:bg-[#1c4433] hover:text-[#E5A93C]"
              >
                <ChefHat className="h-4 w-4 text-[#E5A93C]" />
                Dashboard
              </Link>
              <Link
                to="/chef/menu"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[#FAF7F2] transition hover:bg-[#1c4433] hover:text-[#E5A93C]"
              >
                Menu
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-2 border-l border-[#2c5e49] pl-3">
              <span className="flex items-center gap-1.5 rounded-md bg-[#1c4433] px-3 py-1.5 text-xs font-semibold text-[#FAF7F2]">
                <User className="h-3.5 w-3.5 text-[#E5A93C]" />
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                title="Logout"
                className="flex items-center gap-1 rounded-md border border-[#2c5e49] px-2.5 py-1.5 text-xs font-medium text-[#FAF7F2] transition hover:bg-[#1c4433]"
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
            className="flex items-center justify-center rounded-md border border-[#2c5e49] bg-[#1c4433] p-1.5 text-[#E5A93C] transition hover:bg-[#245641]"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
