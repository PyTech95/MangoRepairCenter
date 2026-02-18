import React from "react";

const Services = () => {
  return (
    <>
      {/* ================= Featured Services ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Featured Services</h2>
            <p className="text-gray-600 mt-2">
              Professional repair services at your doorstep
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
              <img
                src="/ac.webp"
                alt="AC Repair"
                className="w-full h-40 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">AC Repair</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Complete repair and servicing for ACs, Washing Machines,
                Fridges, and Microwaves. Fast, reliable doorstep service.
              </p>
              <a
                href="tel:+919310173063"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg transition"
              >
                Book Service Now
              </a>
            </div>

            {/* Card 2 */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
              <img
                src="/washing_repair.webp"
                alt="Washing Machine Repair"
                className="w-full h-40 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">
                Washing Machine Repair
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                Expert repair for Front Load, Top Load, and Semi-Automatic
                machines. Fast doorstep service in Mango, Jamshedpur.
              </p>
              <a
                href="tel:+919310173063"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg transition"
              >
                Book Service Now
              </a>
            </div>

            {/* Card 3 */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
              <img
                src="/fridge.webp"
                alt="Fridge Repair"
                className="w-full h-40 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Fridge Repair</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Refrigerator repair for all models. Genuine parts and fast
                service in Mango, Jamshedpur.
              </p>
              <a
                href="tel:+919310173063"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg transition"
              >
                Book Service Now
              </a>
            </div>

            {/* Card 4 */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
              <img
                src="/microvawe.jpg"
                alt="Microwave Repair"
                className="w-full h-40 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Microwave Repair</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Expert microwave repair for Solo, Grill & Convection models.
                Safe and reliable service.
              </p>
              <a
                href="tel:+919310173063"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg transition"
              >
                Book Service Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Quick Services ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Quick Services</h2>
            <p className="text-gray-600 mt-2">
              Select your appliance and book instantly
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Quick Card Template */}
            {[
              { icon: "❄️", title: "AC Service", desc: "All brands & models" },
              { icon: "🌀", title: "Washing Machine", desc: "Front & Top Load" },
              { icon: "🧊", title: "Fridge Repair", desc: "All refrigerator types" },
              { icon: "📡", title: "Microwave", desc: "Solo & Convection" },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {service.desc}
                </p>

                <div className="flex justify-center gap-3">
                  <a
                    href="tel:+919310173063"
                    className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium transition"
                  >
                    Call
                  </a>
                  <a
                    href="https://wa.me/919310173063?text=Hi,%20I'm%20interested%20in%20your%20services."
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-gray-600 mt-2">
              Simple 3-step process to get your appliance fixed
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                number: "1",
                title: "Call/WhatsApp Booking",
                desc: "Contact us via Call or WhatsApp. Share your appliance issue and preferred time slot.",
              },
              {
                number: "2",
                title: "Technician Visit",
                desc: "Our expert technician visits your doorstep with tools and genuine spare parts.",
              },
              {
                number: "3",
                title: "Repair Done + Support",
                desc: "We fix your appliance on the spot with warranty. Post-service support included.",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="w-14 h-14 flex items-center justify-center mx-auto mb-4 bg-yellow-400 text-black font-bold text-xl rounded-full">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Our Services ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Services</h2>
            <p className="text-gray-600 mt-2">
              Complete appliance repair solutions in Mango, Jamshedpur
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                img: "/ac_repair.jpg",
                title: "AC Repair & Service",
                list: [
                  "Gas Refilling & Leak Fixing",
                  "Cooling Issues",
                  "Installation & Uninstallation",
                  "Regular Servicing",
                ],
              },
              {
                img: "/washing_repair.webp",
                title: "Washing Machine Repair",
                list: [
                  "Not Starting/Spinning",
                  "Water Leakage",
                  "Drum & Motor Issues",
                  "Electronic Panel Repair",
                ],
              },
              {
                img: "/fridge.webp",
                title: "Fridge Repair",
                list: [
                  "Not Cooling Properly",
                  "Freezer Problems",
                  "Water Leakage",
                  "Compressor Issues",
                ],
              },
              {
                img: "/micro.webp",
                title: "Microwave Repair",
                list: [
                  "Not Heating Food",
                  "Turntable Issues",
                  "Display Problems",
                  "Door Lock/Switch",
                ],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-40 object-cover"
                />

                <div className="p-6">
                  <div className="text-yellow-500 font-semibold mb-2">
                    ⭐ 5/5
                  </div>

                  <h3 className="text-lg font-bold mb-4">
                    {service.title}
                  </h3>

                  <ul className="text-sm text-gray-600 mb-6 space-y-1">
                    {service.list.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>

                  <div className="flex gap-3">
                    <a
                      href="tel:+919310173063"
                      className="flex-1 text-center bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 rounded-lg transition"
                    >
                      Call Now
                    </a>
                    <a
                      href="https://wa.me/919310173063?text=Hi,%20I'm%20interested%20in%20your%20services."
                      className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
};

export default Services;
