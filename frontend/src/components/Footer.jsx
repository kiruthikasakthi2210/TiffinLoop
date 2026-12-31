import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

const TOP_SERVICES = [
  "Homemade Breakfast Delivery",
  "Lunch Delivery",
  "Dinner Delivery",
  "Pure Veg Meals",
  "Non-Veg Meals",
  "Weekly Meal Plans",
  "Monthly Meal Plans",
  "Office Lunch Delivery",
  "Corporate Catering",
  "Birthday Catering",
  "Party Orders & Bulk Food",
  "Festival Catering",
  "Healthy Diet Meals",
  "Kids Meals",
];

const DELIVERY_AREAS = [
  "Saravanampatti",
  "Kalapatti",
  "Peelamedu",
  "RS Puram",
  "Vadavalli",
  "Mallumichampatti",
  "Ramanathapuram",
  "Nanjundapuram",
  "Vellalore",
  "Chettipalayam",
  "Podanur",
  "Sundarapuram",
  "Kuniyamuthur",
  "Madukkarai",
  "Kurichi",
  "SIDCO Kurichi",
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5A93C]/40 bg-[#FAF7F2] text-[#143326]">
      <div className="mx-auto max-w-[1360px] px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Explore */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">Explore</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#5C6B73]">
              <li><Link to="/" className="transition-colors hover:text-[#E5A93C]">Home</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#E5A93C]">About</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-[#E5A93C]">All Services</Link></li>
              <li><Link to="/location" className="transition-colors hover:text-[#E5A93C]">Delivery Locations</Link></li>
              <li><Link to="/faq" className="transition-colors hover:text-[#E5A93C]">FAQ</Link></li>
              <li><Link to="/blog" className="transition-colors hover:text-[#E5A93C]">Blog</Link></li>
              <li><Link to="/faq" className="transition-colors hover:text-[#E5A93C]">Delivery Policy</Link></li>
              <li><Link to="/faq" className="transition-colors hover:text-[#E5A93C]">Refund Policy</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#E5A93C]">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Top Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">
              Top Services
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#5C6B73]">
              {TOP_SERVICES.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="transition-colors hover:text-[#E5A93C]"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery Areas */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">
              Delivery Areas
            </h3>
            <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5 text-xs text-[#5C6B73]">
              {DELIVERY_AREAS.map((area, idx) => (
                <span key={area}>
                  <Link
                    to={`/location?area=${encodeURIComponent(area)}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="transition-colors hover:text-[#E5A93C]"
                  >
                    {area}
                  </Link>
                  {idx < DELIVERY_AREAS.length - 1 ? "," : ""}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E7C7B]">
              Contact Us
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-[#5C6B73]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                <span>No. 42, Green Valley Layout, Peelamedu, Coimbatore - 641004</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                <a href="tel:+919876543210" className="transition-colors hover:text-[#E5A93C]">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                <a
                  href="mailto:support@tiffinloop.in"
                  className="transition-colors hover:text-[#E5A93C]"
                >
                  support@tiffinloop.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                <span>@tiffinloop_cbe</span>
              </li>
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
