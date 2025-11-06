import axios from 'axios';

// TODO: Replace with your backend API URL
// This will be your Node.js/Express backend that handles MySQL connections
export const API_BASE_URL = 'YOUR_BACKEND_API_URL';

// TODO: Replace with your FlightAware API credentials
// You'll need to provide:
// - FlightAware API username
// - FlightAware API key
export const FLIGHTAWARE_CONFIG = {
  username: 'YOUR_FLIGHTAWARE_USERNAME',
  apiKey: 'YOUR_FLIGHTAWARE_API_KEY',
  baseUrl: 'https://flightxml.flightaware.com/json/FlightXML2'
};

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

