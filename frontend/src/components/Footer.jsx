import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5A93C]/40 bg-[#FAF7F2] text-[#143326]">
      <div className="mx-auto max-w-[1360px] px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Explore */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">Explore</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#5C6B73]">
              <li><Link to="/" className="hover:text-[#143326]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#143326]">About</Link></li>
              <li><Link to="/services" className="hover:text-[#143326]">All Services</Link></li>
              <li><Link to="/location" className="hover:text-[#143326]">Delivery Locations</Link></li>
              <li><Link to="/faq" className="hover:text-[#143326]">FAQ</Link></li>
              <li><Link to="/blog" className="hover:text-[#143326]">Blog</Link></li>
              <li><Link to="/faq" className="hover:text-[#143326]">Delivery Policy</Link></li>
              <li><Link to="/faq" className="hover:text-[#143326]">Refund Policy</Link></li>
              <li><Link to="/about" className="hover:text-[#143326]">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Top Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">
              Top Services
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#5C6B73]">
              <li>Homemade Breakfast Delivery</li>
              <li>Lunch Delivery</li>
              <li>Dinner Delivery</li>
              <li>Pure Veg Meals & Non-Veg Meals</li>
              <li>Weekly & Monthly Meal Plans</li>
              <li>Office Lunch & Corporate Catering</li>
              <li>Birthday, Party & Festival Catering</li>
              <li>Healthy Diet & Kids Meals</li>
            </ul>
          </div>

          {/* Delivery Areas */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">
              Delivery Areas
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#5C6B73]">
              Saravanampatti, Kalapatti, Peelamedu, RS Puram, Vadavalli, Mallumichampatti,
              Ramanathapuram, Nanjundapuram, Vellalore, Chettipalayam, Podanur, Sundarapuram,
              Kuniyamuthur, Madukkarai, Kurichi, SIDCO Kurichi.
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">
              Contact Us
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#5C6B73]">
              <li>No. 42, Green Valley Layout, Peelamedu, Coimbatore - 641004</li>
              <li>+91 98765 43210</li>
              <li>support@tiffinloop.in</li>
              <li>@tiffinloop_cbe</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E5A93C]/30 pt-5 text-center text-xs text-[#5C6B73]">
          © 2026 TiffinLoop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
