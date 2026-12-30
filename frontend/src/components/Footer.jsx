import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5A93C]/20 bg-[#143326] text-[#FAF7F2] dark:bg-[#0E1311]">
      <div className="mx-auto max-w-[1360px] px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 no-underline">
              <img
                src="/imagelogo.png.png"
                alt="TiffinLoop logo"
                className="h-10 w-10 shrink-0 rounded-full bg-[#FAF7F2] p-1 object-contain ring-2 ring-[#E5A93C]/60 shadow-sm"
              />
              <span className="font-display text-xl font-bold tracking-tight">
                <span className="text-[#FAF7F2]">Tiffin</span>
                <span className="text-[#E5A93C]">Loop</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-300">
              Fresh hyperlocal home meals delivered daily from trusted local kitchens.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-300">
              <li>
                <Link to="/customer" className="transition hover:text-[#E5A93C]">
                  Explore Chefs
                </Link>
              </li>
              <li>
                <Link to="/customer/orders" className="transition hover:text-[#E5A93C]">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/customer/wallet" className="transition hover:text-[#E5A93C]">
                  Meal Wallet
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-[#E5A93C]">
                  Login / Become a Chef
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">
              Contact & Support
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-300">
              <li>support@tiffinloop.in</li>
              <li>Daily Dispatch: 7:00 AM – 9:30 PM IST</li>
              <li>Made with ❤️ in Coimbatore</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E5A93C]/20 pt-5 text-center text-xs text-slate-400">
          © 2026 TiffinLoop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
