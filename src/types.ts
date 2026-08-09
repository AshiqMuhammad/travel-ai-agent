export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  departure: {
    city: string;
    code: string;
    time: string;
    date: string;
  };
  arrival: {
    city: string;
    code: string;
    time: string;
    date: string;
  };
  duration: string;
  stops: number;
  stopCities?: string[];
  price: number;
  currency: string;
  seatsLeft: number;
  rating: number;
}

export interface SearchFormData {
  from: string;
  to: string;
  departDate: string;
  returnDate: string;
  passengers: number;
  cabinClass: string;
}