import { Flight, SearchFormData } from '../types';

export const demoFlights: Flight[] = [
  {
    id: 'SKY-001',
    airline: 'SkyPilot Airways',
    airlineCode: 'SP',
    flightNumber: 'SP 2104',
    departure: {
      city: 'New York',
      code: 'JFK',
      time: '07:30',
      date: 'Dec 15, 2025',
    },
    arrival: {
      city: 'London',
      code: 'LHR',
      time: '19:45',
      date: 'Dec 15, 2025',
    },
    duration: '7h 15m',
    stops: 0,
    price: 449,
    currency: 'USD',
    seatsLeft: 8,
    rating: 4.8,
  },
  {
    id: 'SKY-002',
    airline: 'Global Wings',
    airlineCode: 'GW',
    flightNumber: 'GW 8751',
    departure: {
      city: 'New York',
      code: 'JFK',
      time: '11:20',
      date: 'Dec 15, 2025',
    },
    arrival: {
      city: 'London',
      code: 'LGW',
      time: '00:10',
      date: 'Dec 16, 2025',
    },
    duration: '9h 50m',
    stops: 1,
    stopCities: ['Reykjavik (KEF)'],
    price: 329,
    currency: 'USD',
    seatsLeft: 15,
    rating: 4.3,
  },
  {
    id: 'SKY-003',
    airline: 'AeroVault',
    airlineCode: 'AV',
    flightNumber: 'AV 6629',
    departure: {
      city: 'New York',
      code: 'JFK',
      time: '22:45',
      date: 'Dec 14, 2025',
    },
    arrival: {
      city: 'London',
      code: 'LHR',
      time: '12:30',
      date: 'Dec 15, 2025',
    },
    duration: '11h 45m',
    stops: 2,
    stopCities: ['Boston (BOS)', 'Dublin (DUB)'],
    price: 279,
    currency: 'USD',
    seatsLeft: 3,
    rating: 3.9,
  },
];

export const searchFlights = (_data: SearchFormData): Flight[] => {
  // Simulate search delay
  return demoFlights;
};