import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          Mango <span className="text-yellow-500">Repair Center</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
          <Link to="/" className="hover:text-yellow-500 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-yellow-500 transition">
            About
          </Link>
          <Link to="/choose-us" className="hover:text-yellow-500 transition">
            Why Choose Us
          </Link>
          <Link to="/our-services" className="hover:text-yellow-500 transition">
            Our Services
          </Link>
          <Link to="/contact" className="hover:text-yellow-500 transition">
            Contact
          </Link>
        </nav>

        {/* Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="tel:+919310173063"
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-xl font-semibold transition"
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/919310173063"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-xl font-semibold transition"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-gray-100 px-6 pb-4 space-y-4">
          <Link to="/" className="block" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" className="block" onClick={() => setOpen(false)}>About</Link>
          <Link to="/choose-us" className="block" onClick={() => setOpen(false)}>Why Choose Us</Link>
          <Link to="/our-services" className="block" onClick={() => setOpen(false)}>Our Services</Link>
          <Link to="/contact" className="block" onClick={() => setOpen(false)}>Contact</Link>

          <div className="flex flex-col gap-3 pt-4">
            <a
              href="tel:+919310173063"
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg text-center"
            >
              📞 Call Now
            </a>

            <a
              href="https://wa.me/919310173063"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

