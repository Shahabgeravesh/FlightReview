-- FlightReview Database Schema
-- 
-- This SQL script creates the necessary tables for the FlightReview app.
-- Run this script in your MySQL database to set up the schema.
--
-- TODO: Replace with your actual database name
-- CREATE DATABASE IF NOT EXISTS flightreview_db;
-- USE flightreview_db;

-- Reviews table
-- Stores all flight reviews submitted by users
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    flight_number VARCHAR(20) NOT NULL,
    route VARCHAR(50) NOT NULL, -- e.g., "JFK-LAX"
    date DATE NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comfort TINYINT(1) NOT NULL DEFAULT 0, -- 1 for like, 0 for dislike
    entertainment TINYINT(1) NOT NULL DEFAULT 0,
    price TINYINT(1) NOT NULL DEFAULT 0,
    food TINYINT(1) NOT NULL DEFAULT 0,
    service TINYINT(1) NOT NULL DEFAULT 0,
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_route (route),
    INDEX idx_flight_number (flight_number),
    INDEX idx_date (date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional: Users table (if you want to store additional user info)
-- Note: Firebase handles authentication, but you might want to store user profiles
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(255) PRIMARY KEY, -- Firebase UID
    email VARCHAR(255) NOT NULL UNIQUE,
    display_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

