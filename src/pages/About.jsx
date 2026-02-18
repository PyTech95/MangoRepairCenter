import React from "react";

const About = () => {
  return (
    <>
      {/* ================= Hero Section ================= */}
      <section className="bg-yellow-400 py-20 text-center">
        <h1 className="text-4xl font-bold text-black mb-4">About Us</h1>
        <p className="text-black/80 text-lg mb-6">
          Your trusted appliance repair partner in Mango, Jamshedpur
        </p>
        <div className="inline-block bg-white px-6 py-2 rounded-full font-medium shadow">
          ⭐ 5/5 Customer Rating
        </div>
      </section>

      {/* ================= About Content ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Welcome to Mango Repair Center
            </h2>
            <p className="text-gray-600 mb-4">
              We are a leading appliance repair service provider in Mango,
              Jamshedpur, dedicated to providing fast, reliable, and professional
              repair solutions for all your home appliances.
            </p>
            <p className="text-gray-600 mb-4">
              Our mission is to make appliance repair easy, accessible, and
              hassle-free with expert technicians and genuine spare parts.
            </p>
            <p className="text-gray-600">
              We specialize in AC, Washing Machines, Refrigerators, and
              Microwaves of all brands and models.
            </p>
          </div>

          {/* Image */}
          <div className="my-16">
            <img
              src="/technician.png"
              alt="Professional Technician"
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />
          </div>

          {/* Mission & Promise */}
          <div className="grid md:grid-cols-2 gap-10 mb-16">
            <div className="bg-gray-50 p-10 rounded-2xl shadow">
              <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide fast, reliable, and professional appliance repair
                services at your doorstep in Mango, Jamshedpur.
              </p>
            </div>

            <div className="bg-gray-50 p-10 rounded-2xl shadow">
              <h3 className="text-2xl font-semibold mb-4">Our Promise</h3>
              <p className="text-gray-600 leading-relaxed">
                We deliver quality service with genuine spare parts,
                transparent communication, and warranty on all repairs.
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: "🔧",
                title: "Professional Work",
                text: "Certified technicians using professional tools for long-lasting repairs.",
              },
              {
                icon: "⚡",
                title: "Quick Booking",
                text: "Instant booking via Call or WhatsApp with fast response time.",
              },
              {
                icon: "📍",
                title: "Local Service",
                text: "Based in Mango, Jamshedpur with quick service across all local areas.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>

          {/* What Sets Us Apart */}
          <div className="bg-gray-50 p-12 rounded-2xl shadow-sm text-center">
            <h2 className="text-3xl font-bold mb-10">What Sets Us Apart</h2>

            <div className="grid md:grid-cols-2 gap-10 text-left">
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-yellow-500">
                    ✓ Expert Technicians
                  </h4>
                  <p className="text-gray-600">
                    Highly skilled professionals with years of experience.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-yellow-500">
                    ✓ Genuine Spare Parts
                  </h4>
                  <p className="text-gray-600">
                    Authentic parts from authorized suppliers.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-yellow-500">
                    ✓ Service Warranty
                  </h4>
                  <p className="text-gray-600">
                    All repairs include warranty coverage.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-yellow-500">
                    ✓ Same-Day Service
                  </h4>
                  <p className="text-gray-600">
                    Quick response across Mango, Jamshedpur.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-yellow-500">
                    ✓ All Brands Covered
                  </h4>
                  <p className="text-gray-600">
                    Samsung, LG, Whirlpool, and more.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-yellow-500">
                    ✓ 5/5 Customer Rating
                  </h4>
                  <p className="text-gray-600">
                    Trusted by hundreds of satisfied customers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Service Process ================= */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Service Process</h2>
          <p className="text-gray-600 mb-12">
            How we ensure quality repair service
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1️⃣", title: "Contact Us", text: "Call or WhatsApp to share your issue" },
              { step: "2️⃣", title: "Diagnosis", text: "Technician visits and checks the problem" },
              { step: "3️⃣", title: "Repair", text: "We fix it with genuine parts" },
              { step: "4️⃣", title: "Support", text: "Post-service warranty support" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <div className="text-4xl text-yellow-500 mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA Section ================= */}
      <section className="py-16 bg-yellow-400 text-center">
        <h2 className="text-3xl font-bold text-black mb-4">
          Experience the Best Appliance Repair Service
        </h2>
        <p className="text-black/80 mb-8">
          Book your service now and let our experts take care of your appliances.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="tel:+919310173063"
            className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            📞 Call Now
          </a>
          <a
            href="https://wa.me/919310173063?text=Hi,%20I'm%20interested%20in%20your%20services."
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg transition"
          >
            WhatsApp Booking
          </a>
        </div>
      </section>
    </>
  );
};

export default About;
