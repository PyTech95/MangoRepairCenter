import React from "react";

const WhyReviewsArea = () => {
  return (
    <>
      {/* ================= Why Choose Us ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Why Choose Us</h2>
            <p className="text-gray-600 mt-2">
              Your trusted appliance repair partner in Mango, Jamshedpur
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Fast & Reliable", desc: "Same-day doorstep service across Mango, Jamshedpur with quick turnaround." },
              { num: "2", title: "Expert Technician", desc: "Highly skilled technicians who diagnose and fix issues efficiently." },
              { num: "3", title: "Clean Work", desc: "We maintain cleanliness during and after repair service." },
              { num: "4", title: "Genuine Parts", desc: "We use authentic spare parts for long-lasting repairs." },
              { num: "5", title: "Service Warranty", desc: "Every repair comes with warranty coverage." },
              { num: "6", title: "Easy Booking", desc: "Simple Call or WhatsApp booking process." },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-yellow-400 text-black font-bold rounded-full mb-4">
                  {item.num}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Customer Reviews ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Customer Reviews</h2>
            <p className="text-gray-600 mt-2">
              What our customers say about our service
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Score Section */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl font-bold text-center">5.0</div>
              <div className="text-center text-yellow-500 text-xl my-2">
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-center text-gray-600 mb-6">Out of 5</p>

              {[95, 5, 0, 0, 0].map((width, i) => (
                <div key={i} className="flex items-center mb-3">
                  <span className="w-16 text-sm">{5 - i} Star</span>
                  <div className="flex-1 bg-gray-200 h-2 rounded ml-3">
                    <div
                      className="bg-yellow-400 h-2 rounded"
                      style={{ width: `${width}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              {[
                {
                  name: "Rajesh Kumar",
                  text: "Excellent AC repair service! Fixed cooling issue quickly. Highly recommended in Mango area.",
                },
                {
                  name: "Priya Singh",
                  text: "Washing machine repaired same day. Genuine parts and helpful technician.",
                },
                {
                  name: "Amit Verma",
                  text: "Quick fridge repair service. Diagnosed compressor issue immediately.",
                },
                {
                  name: "Sunita Devi",
                  text: "Microwave repaired in one visit with warranty. Clean and professional work.",
                },
              ].map((review, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
                >
                  <div className="flex justify-between mb-3">
                    <h4 className="font-semibold">{review.name}</h4>
                    <div className="text-yellow-500">⭐⭐⭐⭐⭐</div>
                  </div>
                  <p className="text-gray-600 text-sm">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= Service Area ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Service Area</h2>
            <p className="text-gray-600 mb-6">
              We provide doorstep appliance repair services across Mango and
              surrounding localities in Jamshedpur.
            </p>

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
              ].map((area, index) => (
                <span
                  key={index}
                  className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Right CTA */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">
              Book Your Service Now
            </h3>
            <p className="text-gray-600 mb-6">
              Get fast doorstep repair service in your area.
            </p>

            <div className="flex flex-wrap gap-4 mb-6">
              <a
                href="tel:+919310173063"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-6 py-3 rounded-lg transition"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919310173063?text=Hi,%20I'm%20interested%20in%20your%20services."
                className="bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-lg transition"
              >
                WhatsApp
              </a>
            </div>

            <a
              href="/contact"
              className="border-2 border-yellow-400 text-yellow-500 hover:bg-yellow-400 hover:text-black px-6 py-3 rounded-lg font-medium transition inline-block"
            >
              View Contact Details
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyReviewsArea;
