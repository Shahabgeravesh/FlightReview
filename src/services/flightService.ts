import axios from 'axios';
import { FLIGHTAWARE_CONFIG } from '../config/api';
import { Flight, FlightSearchParams } from '../types';

/**
 * Search for flights using FlightAware API
 */
export const searchFlights = async (params: FlightSearchParams): Promise<Flight[]> => {
  try {
    // Format date for FlightAware API (YYYY-MM-DD)
    const date = params.date;
    const flightNumber = params.flightNumber.toUpperCase();

    // FlightAware API call
    const response = await axios.get(
      `${FLIGHTAWARE_CONFIG.baseUrl}/InFlightInfo`,
      {
        params: {
          ident: flightNumber,
          howMany: 15,
        },
        auth: {
          username: FLIGHTAWARE_CONFIG.username,
          password: FLIGHTAWARE_CONFIG.apiKey,
        },
      }
    );

    // Parse FlightAware response
    const flights = response.data?.InFlightInfoResult?.flights || [];
    
    // Filter by date and format
    const formattedFlights: Flight[] = flights
      .filter((flight: any) => {
        const flightDate = flight.filed_departuretime?.split(' ')[0];
        return flightDate === date;
      })
      .map((flight: any) => ({
        ident: flight.ident,
        faFlightID: flight.faFlightID,
        origin: flight.origin,
        destination: flight.destination,
        departureTime: flight.filed_departuretime,
        arrivalTime: flight.estimatedarrivaltime,
        aircraftType: flight.aircrafttype,
        status: flight.status,
      }));

    return formattedFlights;
  } catch (error) {
    console.error('Error searching flights:', error);
    throw new Error('Failed to search flights. Please check your FlightAware API credentials.');
  }
};

/**
 * Get detailed flight information
 */
export const getFlightDetails = async (flightId: string): Promise<Flight | null> => {
  try {
    const response = await axios.get(
      `${FLIGHTAWARE_CONFIG.baseUrl}/InFlightInfo`,
      {
        params: {
          ident: flightId,
          howMany: 1,
        },
        auth: {
          username: FLIGHTAWARE_CONFIG.username,
          password: FLIGHTAWARE_CONFIG.apiKey,
        },
      }
    );

    const flight = response.data?.InFlightInfoResult?.flights?.[0];
    if (!flight) return null;

    return {
      ident: flight.ident,
      faFlightID: flight.faFlightID,
      origin: flight.origin,
      destination: flight.destination,
      departureTime: flight.filed_departuretime,
      arrivalTime: flight.estimatedarrivaltime,
      aircraftType: flight.aircrafttype,
      status: flight.status,
    };
  } catch (error) {
    console.error('Error fetching flight details:', error);
    throw new Error('Failed to fetch flight details.');
  }
};

