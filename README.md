# FlightReview App

A React Native mobile application for reviewing flights, built with Expo, Firebase Authentication, MySQL database, and FlightAware API integration.

## Features

- 🔐 Firebase Authentication (Email/Password)
- ✈️ Flight search using FlightAware API
- 📝 Flight review submission with star ratings and aspect ratings
- 📊 Route statistics and analytics
- 📱 Share confirmation cards on social media
- 🎨 Modern, user-friendly interface

## Project Structure

```
FlightReview/
├── src/
│   ├── config/          # Configuration files (Firebase, API)
│   ├── contexts/        # React contexts (Auth)
│   ├── navigation/      # Navigation setup
│   ├── screens/         # App screens
│   ├── services/        # API services
│   └── types/           # TypeScript type definitions
├── backend/             # Node.js/Express backend API
│   ├── server.js        # Main server file
│   ├── database.sql     # Database schema
│   └── package.json     # Backend dependencies
└── App.tsx              # Main app entry point
```

## Setup Instructions

### Prerequisites

1. **Node.js** (v16 or higher)
2. **MySQL** database
3. **Firebase** project
4. **FlightAware** API account
5. **Expo CLI** (optional, for development)

### 1. Frontend Setup

```bash
cd FlightReview
npm install
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Configuration Required

You'll need to provide the following credentials:

#### Firebase Configuration
- Open `src/config/firebase.ts`
- Replace with your Firebase project credentials:
  - API Key
  - Auth Domain
  - Project ID
  - Storage Bucket
  - Messaging Sender ID
  - App ID

#### Backend API Configuration
- Open `src/config/api.ts`
- Set `API_BASE_URL` to your backend server URL (e.g., `http://localhost:3000` or your production URL)

#### FlightAware API Configuration
- Open `src/config/api.ts`
- Replace with your FlightAware credentials:
  - Username
  - API Key

#### Database Configuration
- Create your MySQL database
- Run the SQL script in `backend/database.sql` to create tables
- Create `backend/.env` file with your database credentials:
  ```
  DB_HOST=your_mysql_host
  DB_USER=your_mysql_username
  DB_PASSWORD=your_mysql_password
  DB_NAME=flightreview_db
  PORT=3000
  ```

### 4. Start the Backend Server

```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

### 5. Start the Mobile App

```bash
# From the root FlightReview directory
npm start
```

Then scan the QR code with Expo Go app on your device, or press `i` for iOS simulator or `a` for Android emulator.

## App Flow

1. **Login/Sign Up** - User authenticates with Firebase
2. **Flight Search** - User enters flight number and date
3. **Flight Details** - View flight information from FlightAware
4. **Write Review** - Submit review with star rating and aspect ratings
5. **Confirmation** - View statistics and share confirmation card

## Database Schema

The app uses a MySQL database with the following main table:

- **reviews**: Stores flight reviews with ratings and aspect preferences

See `backend/database.sql` for the complete schema.

## API Endpoints

### Backend API (Express Server)

- `POST /reviews` - Submit a new review
- `GET /reviews/statistics/:route` - Get route statistics
- `GET /reviews/user/:userId` - Get user's reviews
- `GET /health` - Health check

## Technologies Used

- **Frontend**: React Native, Expo, TypeScript
- **Navigation**: React Navigation
- **Authentication**: Firebase Auth
- **Backend**: Node.js, Express
- **Database**: MySQL
- **Flight Data**: FlightAware API
- **Sharing**: Expo Sharing, react-native-view-shot

## Notes

- The app does not use dummy data - all data comes from real APIs and database
- The FlightReview logo is included in the confirmation card for social media sharing
- The backend API must be running for the app to submit reviews and fetch statistics

## Next Steps for Production

1. Set up a production backend server (e.g., AWS, Heroku, DigitalOcean)
2. Configure Firebase for production
3. Set up MySQL database on a cloud provider
4. Update API URLs in the app configuration
5. Test on both iOS and Android devices
6. Submit to App Store and Google Play Store

## Support

For issues or questions, please check the configuration files and ensure all credentials are properly set up.

