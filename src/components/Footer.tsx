export default function Footer() {
  const links = ['Home', 'Search Flights', 'About', 'Contact'];
  const services = ['Flight Search', 'Price Alerts', 'Travel Guide', 'Support'];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white text-sm font-bold">
                ✈
              </div>
              <span className="text-xl font-bold text-white">
                Sky<span className="text-blue-400">Pilot</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your AI-powered flight booking agent. Find, compare, and book the best flights worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {links.map((item) => (
                <li key={item}>
                  <a href={item === 'Home' ? '#home' : item === 'Search Flights' ? '#search' : item === 'About' ? '#about' : '#'} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item}>
                  <span className="text-gray-400 text-sm cursor-default">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>hello@skypilot.com</li>
              <li>+1 (555) 123-4567</li>
              <li>New York, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">&copy; 2025 SkyPilot. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <button className="hover:text-gray-300 transition-colors cursor-pointer">Privacy Policy</button>
            <button className="hover:text-gray-300 transition-colors cursor-pointer">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}