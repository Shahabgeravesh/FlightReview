export interface User {
  id: string;
  email: string;
  displayName?: string;
}

export interface Flight {
  ident: string;
  faFlightID?: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  aircraftType?: string;
  status?: string;
}

export interface FlightSearchParams {
  flightNumber: string;
  date: string; // YYYY-MM-DD format
}

export interface FlightAspect {
  comfort: boolean;
  entertainment: boolean;
  price: boolean;
  food: boolean;
  service: boolean;
}

export interface Review {
  id?: string;
  userId: string;
  flightNumber: string;
  route: string; // e.g., "JFK-LAX"
  date: string;
  rating: number; // 1-5
  aspects: FlightAspect;
  comments?: string;
  createdAt?: string;
}

export interface RouteStatistics {
  route: string;
  averageRating: number;
  totalReviews: number;
  aspectRatings: {
    comfort: { likes: number; dislikes: number };
    entertainment: { likes: number; dislikes: number };
    price: { likes: number; dislikes: number };
    food: { likes: number; dislikes: number };
    service: { likes: number; dislikes: number };
  };
}

