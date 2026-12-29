import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const me = await login(username, password);
      navigate(me.role === "HOME_CHEF" ? "/chef" : "/customer");
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid username or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-2xl bg-[#FFFFFF] p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-2xl font-bold text-[#1A252C]">Sign in to Tiffin Loop</h1>
        <p className="mt-1 text-sm text-[#5C6B73]">
          Welcome back! Enter your credentials to continue.
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1A252C]">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1A252C]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#1E4D5C] py-2.5 text-sm font-semibold text-white hover:bg-[#163a45] disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#5C6B73]">
          New to Tiffin Loop?{" "}
          <Link to="/register" className="font-semibold text-[#1E4D5C] hover:underline">
            Create an account
          </Link>
        </p>

        <div className="mt-4 border-t border-[#DCE5E9] pt-4 text-center">
          <a
            href={`${(
              import.meta.env.VITE_API_URL ||
              import.meta.env.VITE_API_BASE_URL ||
              "https://tiffinloop-o47s.onrender.com/api"
            ).replace(/\/api\/?$/, "")}/admin/`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#5C6B73] transition hover:text-[#1E4D5C] hover:underline"
          >
            Admin Login →
          </a>
        </div>
      </div>
    </div>
  );
}
