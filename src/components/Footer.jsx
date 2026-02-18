export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Column 1 - Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Mango <span className="text-yellow-500">Repair Center</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Professional appliance repair service in Mango, Jamshedpur.
            Fast doorstep service with expert technicians and genuine spare parts.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-yellow-500 transition">Home</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition">About</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition">Our Services</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 - Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Our Services</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-yellow-500 transition">AC Repair</li>
            <li className="hover:text-yellow-500 transition">Washing Machine Repair</li>
            <li className="hover:text-yellow-500 transition">Fridge Repair</li>
            <li className="hover:text-yellow-500 transition">Microwave Repair</li>
          </ul>
        </div>

        {/* Column 4 - Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li>📍 Mango, Jamshedpur Jharkhand</li>
            <li>
              📞{" "}
              <a
                href="tel:+919310173063"
                className="hover:text-yellow-500 transition"
              >
                +91 9310173063
              </a>
            </li>
          </ul>

        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Mango Repair Center. All Rights Reserved.
      </div>

    </footer>
  );
}
