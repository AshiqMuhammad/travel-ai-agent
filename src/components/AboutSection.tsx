export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image side */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-8 sm:p-12 lg:p-16 flex items-center justify-center min-h-[280px]">
              <div className="text-center">
                <div className="text-6xl mb-4">✈️</div>
                <h3 className="text-3xl font-bold text-white mb-2">SkyPilot</h3>
                <p className="text-blue-200/80">Est. 2025</p>
              </div>
            </div>

            {/* Content side */}
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
                About SkyPilot
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  SkyPilot is a next-generation flight booking platform designed to make travel
                  planning effortless. We combine intelligent search technology with a clean,
                  intuitive interface to help you find the best flights.
                </p>
                <p>
                  Our platform aggregates data from hundreds of airlines worldwide, giving you
                  access to thousands of routes and competitive pricing — all in one place.
                </p>
                <p>
                  Whether you're planning a business trip, a family vacation, or a solo adventure,
                  SkyPilot helps you get there with confidence.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-8 text-center">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-700">100+</p>
                  <p className="text-xs sm:text-sm text-gray-500">Countries</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-700">500+</p>
                  <p className="text-xs sm:text-sm text-gray-500">Destinations</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-700">24/7</p>
                  <p className="text-xs sm:text-sm text-gray-500">Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}