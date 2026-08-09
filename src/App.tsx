import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SearchCard from './components/SearchCard';
import FlightResults from './components/FlightResults';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import { searchFlights } from './data/flights';
import { Flight, SearchFormData } from './types';

export default function App() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [searched, setSearched] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);

  const handleSearch = useCallback((data: SearchFormData) => {
    const results = searchFlights(data);
    setFlights(results);
    setSearched(true);
    setSelectedFlight(null);
  }, []);

  const handleSelectFlight = useCallback((flight: Flight) => {
    setSelectedFlight(flight);
    const msg = `You selected ${flight.airline} flight ${flight.flightNumber} (${flight.departure.code} → ${flight.arrival.code}) for $${flight.price}.`;
    alert(msg);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <SearchCard onSearch={handleSearch} />
        <FlightResults
          flights={flights}
          searched={searched}
          onSelectFlight={handleSelectFlight}
        />
        <Features />
        <HowItWorks />
        <AboutSection />
      </main>
      <Footer />

      {/* Selected flight snackbar */}
      {selectedFlight && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-3 animate-[fadeIn_0.3s_ease-out]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Flight selected! Check details above.
          <button
            onClick={() => setSelectedFlight(null)}
            className="ml-2 hover:bg-green-500 rounded-lg p-1 transition-colors cursor-pointer"
            aria-label="Dismiss"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}