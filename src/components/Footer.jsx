import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Smart scroll handler for home or terms section
  const handleScrollToSection = (id) => {
    if (location.pathname === "/") {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { replace: false });
      // Wait for navigation before scrolling
      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // Delay to allow route change and DOM render
    }
  };

  return (
    <footer className="pt-8 pb-6 text-gray-300 bg-gray-950">
      <div className="grid grid-cols-1 px-4 mx-auto max-w-7xl sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">

        {/* Brand Info */}
        <div>
          <h2 className="mb-2 text-xl font-bold text-yellow-400">Forehead</h2>
          <p className="text-sm leading-relaxed">
            Your trusted daily lottery platform for transparent draws and instant results.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-2 text-base font-semibold text-yellow-300">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                onClick={() => handleScrollToSection("home")}
                className="text-left transition hover:text-yellow-400"
              >
                Home
              </button>
            </li>
            <li><Link to="/services" className="transition hover:text-yellow-400">Services</Link></li>
            <li><Link to="/about-us" className="transition hover:text-yellow-400">About</Link></li>
            <li><Link to="/contact" className="transition hover:text-yellow-400">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="mb-2 text-base font-semibold text-yellow-300">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                onClick={() => handleScrollToSection("terms")}
                className="text-left transition hover:text-yellow-400"
              >
                Terms & Conditions
              </button>
            </li>
            <li>
              <Link to="/faq" className="transition hover:text-yellow-400">FAQ & Help</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="mb-2 text-base font-semibold text-yellow-300">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1 text-yellow-400" />
              <span>
                Head Office - Forehead Company<br />
                Baruipur, Station Road (Canning Road),<br />
                South 24 PGS, W.B, Kol-144.
              </span>
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-yellow-400" /> +91 8013881718
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-yellow-400" /> forehead2025info@gmail.com
            </li>
          </ul>
        </div>
      </div>

      <div className="py-3 mt-6 text-xs text-center text-gray-500 border-t border-gray-800">
        © {new Date().getFullYear()} Forehead. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
