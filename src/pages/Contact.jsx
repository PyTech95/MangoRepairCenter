export default function Contact() {
  return (
    <div>
      {/* HERO */}
      <section className="py-20 bg-gradient-to-br from-yellow-400 to-yellow-500 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
          Contact & Booking
        </h1>
        <p className="text-lg text-black opacity-90">
          Fast appliance repair service in Mango, Jamshedpur
        </p>
        <div className="mt-4 font-semibold text-black">
          ⭐ 5/5 Customer Rating
        </div>
      </section>

      {/* BOOKING SECTION */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-yellow-400 p-10 rounded-2xl text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-black">
            Book Your Service Now
          </h2>
          <p className="mb-8 text-black">
            We accept bookings only via Call & WhatsApp
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919310173063"
              className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              📞 Call +91 9310173063
            </a>

            <a
              href="https://wa.me/919310173063"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              WhatsApp Booking
            </a>
          </div>
        </div>

        {/* CONTACT GRID */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* CONTACT INFO */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-3xl">📞</div>
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <a
                    href="tel:+919310173063"
                    className="text-yellow-500 hover:text-yellow-400"
                  >
                    +91 9310173063
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">💬</div>
                <div>
                  <h4 className="font-semibold">WhatsApp</h4>
                  <a
                    href="https://wa.me/919310173063"
                    className="text-yellow-500 hover:text-yellow-400"
                  >
                    +91 9310173063
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">📍</div>
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p>Mango, Jamshedpur, Jharkhand</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">⭐</div>
                <div>
                  <h4 className="font-semibold">Rating</h4>
                  <p>5/5 Trusted Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* WORKING HOURS */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6">Working Hours</h3>

            <div className="space-y-6">
              <div className="bg-gray-100 p-6 rounded-xl">
                <h4 className="font-semibold mb-2">
                  Monday - Sunday
                </h4>
                <p className="text-2xl font-semibold text-yellow-500">
                  9:00 AM - 9:00 PM
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Available all 7 days
                </p>
              </div>

              <div className="bg-gray-100 p-6 rounded-xl">
                <h4 className="font-semibold mb-2">
                  ⚡ Same-Day Service
                </h4>
                <p className="text-sm text-gray-600">
                  Book in the morning for same-day doorstep repair.
                </p>
              </div>

              <div className="bg-gray-100 p-6 rounded-xl">
                <h4 className="font-semibold mb-2">
                  📞 Emergency Service
                </h4>
                <p className="text-sm text-gray-600">
                  Call us for urgent appliance repair bookings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6">
              Service Areas
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Mango",
                "Dimna Road",
                "Adityapur",
                "Kadma",
                "Jugsalai",
                "Sakchi",
                "Bistupur",
                "Sonari",
                "Telco",
              ].map((area, i) => (
                <span
                  key={i}
                  className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm"
                >
                  {area}
                </span>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Mango+Jamshedpur+Jharkhand"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
            >
              📍 Open in Google Maps
            </a>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6">
              How to Book Service
            </h3>

            <div className="space-y-6">
              {[
                "Call or WhatsApp us",
                "Share appliance details",
                "Get booking confirmation",
                "Technician visits your home",
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-yellow-500 text-2xl font-semibold">
                    {i + 1}
                  </div>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-yellow-400 text-center px-6">
        <h2 className="text-3xl font-bold mb-4 text-black">
          Ready to Book Your Service?
        </h2>

        <div className="flex justify-center gap-4 flex-wrap mt-6">
          <a
            href="tel:+919310173063"
            className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/919310173063"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            WhatsApp Booking
          </a>
        </div>
      </section>
    </div>
  );
}
