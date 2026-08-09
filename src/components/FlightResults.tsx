import { Flight } from '../types';

interface FlightResultsProps {
  flights: Flight[];
  searched: boolean;
  onSelectFlight: (flight: Flight) => void;
}

export default function FlightResults({ flights, searched, onSelectFlight }: FlightResultsProps) {
  if (!searched) return null;

  if (flights.length === 0) {
    return (
      <section className="max-w-5xl mx-auto px-4 mt-8">
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-lg">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-gray-300 mb-4">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h3 className="text-xl font-bold text-gray-700 mb-2">No flights found</h3>
          <p className="text-gray-500">Try different cities or dates to find available flights.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 mt-8 mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Available Flights
          <span className="text-base font-normal text-gray-500 ml-2">({flights.length} results)</span>
        </h2>
      </div>

      <div className="space-y-4">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-200 p-5 sm:p-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
              {/* Airline */}
              <div className="flex items-center gap-3 min-w-[160px]">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md flex-shrink-0">
                  {flight.airlineCode}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{flight.airline}</p>
                  <p className="text-xs text-gray-400">{flight.flightNumber}</p>
                </div>
              </div>

              {/* Route */}
              <div className="flex-1 flex items-center gap-3 sm:gap-6">
                {/* Departure */}
                <div className="text-center min-w-[80px]">
                  <p className="text-2xl font-bold text-gray-800">{flight.departure.time}</p>
                  <p className="text-xs text-gray-500">{flight.departure.code}</p>
                  <p className="text-xs text-gray-400">{flight.departure.date}</p>
                </div>

                {/* Duration line */}
                <div className="flex-1 flex flex-col items-center px-2">
                  <p className="text-xs font-medium text-gray-500 mb-1">{flight.duration}</p>
                  <div className="w-full flex items-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                    <div className="flex-1 h-0.5 bg-gray-200 relative">
                      {flight.stops > 0 && (
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        </div>
                      )}
                    </div>
                    <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                    {flight.stopCities?.length ? ` (${flight.stopCities.join(', ')})` : ''}
                  </p>
                </div>

                {/* Arrival */}
                <div className="text-center min-w-[80px]">
                  <p className="text-2xl font-bold text-gray-800">{flight.arrival.time}</p>
                  <p className="text-xs text-gray-500">{flight.arrival.code}</p>
                  <p className="text-xs text-gray-400">{flight.arrival.date}</p>
                </div>
              </div>

              {/* Price & Select */}
              <div className="flex lg:flex-col items-center lg:items-end gap-3 lg:gap-1 lg:min-w-[140px]">
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-700">${flight.price}</p>
                  <p className="text-xs text-gray-400">{flight.currency}</p>
                </div>
                <button
                  onClick={() => onSelectFlight(flight)}
                  className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-xl transition-all duration-200 active:scale-[0.97] shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap"
                >
                  Select
                </button>
              </div>
            </div>

            {/* Seats left indicator */}
            <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-400">★</span>
                <span className="text-xs font-medium text-gray-600">{flight.rating.toFixed(1)}</span>
              </div>
              {flight.seatsLeft <= 8 && (
                <p className="text-xs text-amber-600 font-medium">Only {flight.seatsLeft} seats left at this price</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}