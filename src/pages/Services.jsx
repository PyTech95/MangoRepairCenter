export default function Services() {
  const services = [
    {
      title: "AC Repair & Service",
      description:
        "Professional AC repair and servicing for all brands in Mango, Jamshedpur. Split, Window, Inverter & Cassette AC repair with warranty.",
      problems: [
        "AC not cooling properly",
        "Gas refilling & leak detection",
        "Compressor issues",
        "Water leakage",
        "Strange noises",
        "PCB problems",
      ],
      models: [
        "Split AC",
        "Window AC",
        "Inverter AC",
        "Samsung",
        "LG",
        "Voltas",
      ],
    },
    {
      title: "Washing Machine Repair",
      description:
        "Expert front load, top load and semi-automatic washing machine repair at your doorstep in Mango, Jamshedpur.",
      problems: [
        "Not starting",
        "Not spinning",
        "Water leakage",
        "Drum issues",
        "Motor replacement",
        "Error codes",
      ],
      models: [
        "Front Load",
        "Top Load",
        "Samsung",
        "LG",
        "Whirlpool",
        "IFB",
      ],
    },
    {
      title: "Fridge Repair Service",
      description:
        "Reliable refrigerator repair for all brands. Single Door, Double Door & Side-by-Side fridge repair.",
      problems: [
        "Not cooling",
        "Compressor failure",
        "Gas refilling",
        "Water leakage",
        "Ice buildup",
        "Temperature issues",
      ],
      models: [
        "Single Door",
        "Double Door",
        "Samsung",
        "LG",
        "Godrej",
        "Whirlpool",
      ],
    },
    {
      title: "Microwave Repair Service",
      description:
        "Professional microwave oven repair service including Solo, Grill & Convection models.",
      problems: [
        "Not heating",
        "Turntable issue",
        "Display not working",
        "Door lock problem",
        "Keypad issue",
        "Magnetron replacement",
      ],
      models: [
        "Solo",
        "Grill",
        "Convection",
        "Samsung",
        "LG",
        "IFB",
      ],
    },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="py-20 bg-gradient-to-br from-yellow-400 to-yellow-500 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
          Our Services
        </h1>
        <p className="text-lg text-black opacity-90">
          Complete appliance repair solutions in Mango, Jamshedpur
        </p>
        <div className="mt-4 font-semibold text-black">
          ⭐ 5/5 Customer Rating
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 px-6 max-w-7xl mx-auto space-y-20">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6">
              {service.title}
            </h2>

            <div className="mb-6 text-yellow-500 font-semibold">
              ⭐ 5/5 Rated Service
            </div>

            <p className="text-gray-600 mb-8 text-lg">
              {service.description}
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Problems We Fix
                </h3>
                <ul className="space-y-2 text-gray-600">
                  {service.problems.map((item, i) => (
                    <li key={i}><span className="text-amber-500" >✓ </span >{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Models Supported
                </h3>
                <ul className="space-y-2 text-gray-600">
                  {service.models.map((item, i) => (
                    <li key={i}><span className="text-amber-500" >✓ </span >{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:+919310173063"
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold transition"
              >
                📞 Book Service
              </a>

              <a
                href="https://wa.me/919310173063"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-16 bg-yellow-400 text-center px-6">
        <h2 className="text-3xl font-bold mb-4 text-black">
          Need Appliance Repair Service?
        </h2>
        <p className="mb-6 text-black">
          Fast doorstep service in Mango, Jamshedpur.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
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
      </section>
    </div>
  );
}
