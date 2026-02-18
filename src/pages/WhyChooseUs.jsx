export default function WhyChooseUs() {
  return (
    <div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-400 to-yellow-500 text-gray-900 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Why Choose Us
        </h1>
        <p className="text-lg opacity-90">
          Discover what makes us the best appliance repair service in Mango, Jamshedpur
        </p>
        <div className="mt-4 font-semibold">⭐ 5/5 Customer Rating</div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">What Makes Us Different</h2>
          <p className="text-gray-600">Your trusted partner for all appliance repair needs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Fast & Reliable Service",
            "Expert Technicians",
            "Clean & Professional Work",
            "Genuine Spare Parts",
            "Service Warranty",
            "Easy Booking Process",
          ].map((title, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="w-10 h-10 bg-yellow-400 text-black rounded-full flex items-center justify-center font-bold mb-4">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <p className="text-gray-600">
                We provide professional, fast and reliable appliance repair service
                across Mango, Jamshedpur with expert technicians and genuine parts.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Additional Benefits</h2>
            <p className="text-gray-600">More reasons to trust us</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Safety & Hygiene",
              "Transparent Communication",
              "Experienced Team",
              "Local Business",
              "All Brands Covered",
              "Customer Satisfaction",
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-3 text-yellow-500">
                  ✓ {item}
                </h3>
                <p className="text-gray-600">
                  We ensure high quality service, professionalism and complete
                  customer satisfaction in every repair.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Our Commitment to You</h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          From booking to completion, we ensure professionalism, quality, and
          satisfaction at every step.
        </p>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          {["Quality Assurance", "Post-Service Support", "Value for Money"].map((item, i) => (
            <div key={i} className="bg-gray-100 p-6 rounded-xl">
              <h4 className="text-yellow-500 font-semibold mb-3">{item}</h4>
              <p className="text-gray-600">
                We guarantee professional service with warranty and genuine spare parts.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">What Our Customers Say</h2>
          <p className="text-gray-600">Real feedback from satisfied customers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {["Rajesh Kumar", "Priya Singh", "Amit Verma"].map((name, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <div className="flex justify-between mb-3">
                <h4 className="font-semibold">{name}</h4>
                <div>⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600">
                Excellent service! Very professional and quick repair.
                Highly recommended in Mango, Jamshedpur.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-yellow-400 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Experience Quality Service?
        </h2>
        <p className="mb-6">
          Book your appliance repair service now via Call or WhatsApp.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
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
