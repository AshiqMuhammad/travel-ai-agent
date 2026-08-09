const steps = [
  {
    number: '01',
    title: 'Search',
    description: 'Enter your departure city, destination, dates, and preferences. Our smart search engine scans hundreds of routes instantly.',
    color: 'from-blue-600 to-blue-500',
  },
  {
    number: '02',
    title: 'Compare',
    description: 'Browse through curated results with clear pricing, duration, stops, and airline information. Sort and filter to find your match.',
    color: 'from-blue-700 to-blue-600',
  },
  {
    number: '03',
    title: 'Select',
    description: 'Choose your perfect flight and proceed. Simple, transparent pricing with no hidden fees or surprises.',
    color: 'from-blue-800 to-blue-700',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-white to-blue-50/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Three simple steps to your next adventure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-20 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-blue-300 via-blue-500 to-blue-300" />

          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-lg font-bold shadow-lg mb-6 relative z-10 group-hover:scale-110 transition-transform duration-200`}>
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}