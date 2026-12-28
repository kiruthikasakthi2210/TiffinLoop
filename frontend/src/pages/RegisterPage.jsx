import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { registerCustomer, registerChef } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("CUSTOMER");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    pincode: "",
    address: "",
    kitchen_name: "",
    bio: "",
    service_pincode: "",
    fssai_license_no: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (role === "CUSTOMER") {
        await registerCustomer({
          username: form.username,
          email: form.email,
          password: form.password,
          phone: form.phone,
          pincode: form.pincode,
          address: form.address,
        });
        navigate("/customer");
      } else {
        await registerChef(form);
        navigate("/chef");
      }
    } catch (err) {
      const data = err.response?.data;
      setError(
        typeof data === "string"
          ? data
          : data?.detail || JSON.stringify(data) || "Registration failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="rounded-2xl bg-[#FFFFFF] p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-2xl font-bold text-[#1A252C]">Create your account</h1>
        <p className="mt-1 text-sm text-[#5C6B73]">Choose how you want to use Tiffin Loop.</p>

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F8FAFB] p-1">
          <button
            type="button"
            onClick={() => setRole("CUSTOMER")}
            className={`rounded-lg py-2 text-sm font-semibold ${
              role === "CUSTOMER"
                ? "bg-[#1E4D5C] text-white"
                : "text-[#5C6B73] hover:text-[#1A252C]"
            }`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setRole("HOME_CHEF")}
            className={`rounded-lg py-2 text-sm font-semibold ${
              role === "HOME_CHEF"
                ? "bg-[#1E4D5C] text-white"
                : "text-[#5C6B73] hover:text-[#1A252C]"
            }`}
          >
            Home Chef
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1A252C]">Username</label>
              <input
                name="username"
                required
                value={form.username}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A252C]">Email</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1A252C]">Password</label>
              <input
                name="password"
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A252C]">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1A252C]">Pincode</label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1A252C]">Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
              />
            </div>
          </div>

          {role === "HOME_CHEF" && (
            <div className="space-y-3 border-t border-slate-200 pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#4A8E9E]">
                Kitchen Details
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#1A252C]">
                    Kitchen Name
                  </label>
                  <input
                    name="kitchen_name"
                    required
                    value={form.kitchen_name}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A252C]">
                    Service Pincode
                  </label>
                  <input
                    name="service_pincode"
                    required
                    value={form.service_pincode}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1A252C]">
                  FSSAI License No (Optional)
                </label>
                <input
                  name="fssai_license_no"
                  value={form.fssai_license_no}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1E4D5C] focus:outline-none"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-lg bg-[#1E4D5C] py-2.5 text-sm font-semibold text-white hover:bg-[#163a45] disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#5C6B73]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#1E4D5C] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
