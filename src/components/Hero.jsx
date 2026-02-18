export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero.jpg"
          alt="Appliance Repair"
          className="w-full h-full object-cover"
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl px-6">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Appliance Repair Service in Mango, Jamshedpur
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-10">
          AC, Washing Machine, Fridge & Microwave repair — fast doorstep service.
          Booking only via Call/WhatsApp.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-10">
          <a
            href="tel:+919310173063"
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg"
          >
            📞 Book Service Now
          </a>

          <a
            href="https://wa.me/919310173063"
            className="bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg"
          >
            WhatsApp Booking
          </a>
        </div>

        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold mb-14 shadow-md">
          ⭐ Customer Rating: 5/5
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            "✓ Same-Day Visit",
            "✓ Expert Technician",
            "✓ Genuine Spare Parts",
            "✓ Service Warranty",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/10 px-6 py-4 rounded-xl text-sm md:text-base"
            >
              {item}
            </div>
          ))}
        </div>

      </div>

      {/* Floating Buttons */}
      <div className="fixed right-6 bottom-6 flex flex-col gap-4 z-50">
        <a
          href="tel:+919310173063"
          className="bg-yellow-500 hover:bg-yellow-400 w-14 h-14 flex items-center justify-center rounded-full text-black text-xl shadow-lg transition duration-300"
        >
          📞
        </a>

        <a
         href="https://wa.me/919310173063"
         target="_blank"
         rel="noopener noreferrer"
         className="bg-green-500 hover:bg-green-400 w-14 h-14 flex items-center justify-center rounded-full text-white text-xl shadow-lg transition duration-300"
       >
         <i className="fa-brands fa-whatsapp text-white text-3xl"></i>
       </a>

      </div>

    </section>
  );
}
