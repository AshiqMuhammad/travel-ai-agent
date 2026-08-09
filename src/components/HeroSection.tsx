export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f2341] to-[#1a365d]" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/15 border border-blue-400/20 rounded-full text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-blue-400">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          PREMIUM FLIGHT BOOKING
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Your AI Flight
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
            Booking Agent
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-blue-200/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Find the best flights worldwide with intelligent search. Compare prices,
          routes, and airlines — all in one place. Your journey starts here.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#search"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all duration-200 active:scale-[0.97] shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-lg"
          >
            Search Flights
          </a>
          <a
            href="#features"
            className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-2xl border border-white/20 transition-all duration-200 active:scale-[0.97] text-lg backdrop-blur-sm"
          >
            Explore Features
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">200+</p>
            <p className="text-blue-300/70 text-sm mt-1">Airlines</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">50K+</p>
            <p className="text-blue-300/70 text-sm mt-1">Routes</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">98%</p>
            <p className="text-blue-300/70 text-sm mt-1">Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}