import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold tracking-tight text-gray-900">
          TiffinLoop
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          {!user && (
            <>
              <Link to="/login" className="text-gray-600 hover:text-gray-900">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-sky-600 px-3.5 py-1.5 text-white hover:bg-sky-700"
              >
                Register
              </Link>
            </>
          )}

          {user?.role === "CUSTOMER" && (
            <>
              <Link to="/customer" className="text-gray-600 hover:text-gray-900">
                Explore Chefs
              </Link>
              <Link to="/customer/orders" className="text-gray-600 hover:text-gray-900">
                My Orders
              </Link>
              <Link to="/customer/wallet" className="text-gray-600 hover:text-gray-900">
                Wallet
              </Link>
            </>
          )}

          {user?.role === "HOME_CHEF" && (
            <>
              <Link to="/chef" className="text-gray-600 hover:text-gray-900">
                Dashboard
              </Link>
              <Link to="/chef/menu" className="text-gray-600 hover:text-gray-900">
                Menu
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
              <span className="text-xs text-gray-500">{user.username}</span>
              <button
                onClick={handleLogout}
                title="Logout"
                className="flex items-center gap-1 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
