# FlightReview - Setup Requirements

This document lists all the credentials and information you need to provide to complete the setup of your FlightReview app.

## 1. Firebase Configuration

**Location**: `src/config/firebase.ts`

You need to:
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Email/Password authentication in Firebase Console
3. Get your Firebase configuration from Project Settings

**Required values**:
- `apiKey`: Your Firebase API key
- `authDomain`: Your Firebase auth domain (e.g., `your-project.firebaseapp.com`)
- `projectId`: Your Firebase project ID
- `storageBucket`: Your Firebase storage bucket
- `messagingSenderId`: Your Firebase messaging sender ID
- `appId`: Your Firebase app ID

## 2. MySQL Database Setup

**Location**: `backend/database.sql` (run this script in your MySQL database)

**Steps**:
1. Create a MySQL database (you can name it `flightreview_db` or any name you prefer)
2. Run the SQL script in `backend/database.sql` to create the necessary tables
3. Note your database connection details

**Required values** (for `backend/.env`):
- `DB_HOST`: Your MySQL host (e.g., `localhost`, `127.0.0.1`, or your remote MySQL host)
- `DB_USER`: Your MySQL username
- `DB_PASSWORD`: Your MySQL password
- `DB_NAME`: Your database name (e.g., `flightreview_db`)
- `PORT`: Backend server port (default: `3000`)

## 3. Backend API URL

**Location**: `src/config/api.ts`

**Required value**:
- `API_BASE_URL`: Your backend server URL
  - For local development: `http://localhost:3000`
  - For production: Your deployed backend URL (e.g., `https://api.flightreview.com`)

## 4. FlightAware API Credentials

**Location**: `src/config/api.ts`

You need to:
1. Sign up for a FlightAware account at https://www.flightaware.com
2. Get your API credentials from your account dashboard

**Required values**:
- `username`: Your FlightAware username
- `apiKey`: Your FlightAware API key

**Note**: FlightAware may have different API endpoints. You might need to adjust the API calls in `src/services/flightService.ts` based on their actual API documentation.

## 5. Backend Server Setup

**Location**: `backend/`

**Steps**:
1. Navigate to the `backend` directory
2. Run `npm install` to install dependencies
3. Create a `.env` file with your database credentials (see section 2)
4. Start the server with `npm start` or `npm run dev`

The backend server must be running for the app to work properly.

## 6. Logo Asset (Optional)

**Location**: `assets/`

You'll want to add your FlightReview logo image to the `assets/` directory. The confirmation screen currently uses text for the logo, but you can replace it with an actual image.

## Quick Setup Checklist

- [ ] Firebase project created and credentials added to `src/config/firebase.ts`
- [ ] MySQL database created and schema applied (`backend/database.sql`)
- [ ] Backend `.env` file created with database credentials
- [ ] Backend server dependencies installed (`cd backend && npm install`)
- [ ] Backend server URL set in `src/config/api.ts`
- [ ] FlightAware credentials added to `src/config/api.ts`
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend server running (`cd backend && npm start`)
- [ ] App tested on device/simulator

## Testing the Setup

1. Start the backend server: `cd backend && npm start`
2. Start the Expo app: `npm start`
3. Try to sign up/login with Firebase
4. Search for a flight using FlightAware
5. Submit a review and check if it's saved in the database

## Need Help?

If you encounter any issues:
1. Check that all credentials are correctly entered
2. Verify the backend server is running and can connect to MySQL
3. Check the console logs for error messages
4. Verify Firebase authentication is enabled in Firebase Console
5. Ensure FlightAware API credentials are valid

