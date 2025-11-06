/**
 * Backend API Server for FlightReview
 * 
 * This is a Node.js/Express backend that handles:
 * - MySQL database connections
 * - Review submissions
 * - Route statistics calculations
 * 
 * TODO: Install dependencies:
 * npm install express mysql2 cors dotenv
 * 
 * TODO: Set up environment variables in .env file:
 * - DB_HOST=your_mysql_host
 * - DB_USER=your_mysql_user
 * - DB_PASSWORD=your_mysql_password
 * - DB_NAME=flightreview_db
 * - PORT=3000
 */

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'FlightReview API is running' });
});

// Submit a review
app.post('/reviews', async (req, res) => {
  try {
    const {
      userId,
      flightNumber,
      route,
      date,
      rating,
      aspects,
      comments,
    } = req.body;

    // Validate required fields
    if (!userId || !flightNumber || !route || !date || !rating || !aspects) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Insert review
    const [result] = await pool.execute(
      `INSERT INTO reviews (user_id, flight_number, route, date, rating, comfort, entertainment, price, food, service, comments, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        userId,
        flightNumber,
        route,
        date,
        rating,
        aspects.comfort ? 1 : 0,
        aspects.entertainment ? 1 : 0,
        aspects.price ? 1 : 0,
        aspects.food ? 1 : 0,
        aspects.service ? 1 : 0,
        comments || null,
      ]
    );

    const reviewId = result.insertId;

    // Fetch the created review
    const [reviews] = await pool.execute(
      'SELECT * FROM reviews WHERE id = ?',
      [reviewId]
    );

    const review = reviews[0];

    res.status(201).json({
      id: review.id.toString(),
      userId: review.user_id,
      flightNumber: review.flight_number,
      route: review.route,
      date: review.date,
      rating: review.rating,
      aspects: {
        comfort: review.comfort === 1,
        entertainment: review.entertainment === 1,
        price: review.price === 1,
        food: review.food === 1,
        service: review.service === 1,
      },
      comments: review.comments,
      createdAt: review.created_at,
    });
  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Get route statistics
app.get('/reviews/statistics/:route', async (req, res) => {
  try {
    const { route } = req.params;

    // Get all reviews for this route
    const [reviews] = await pool.execute(
      'SELECT * FROM reviews WHERE route = ?',
      [route]
    );

    if (reviews.length === 0) {
      return res.json({
        route: route,
        averageRating: 0,
        totalReviews: 0,
        aspectRatings: {
          comfort: { likes: 0, dislikes: 0 },
          entertainment: { likes: 0, dislikes: 0 },
          price: { likes: 0, dislikes: 0 },
          food: { likes: 0, dislikes: 0 },
          service: { likes: 0, dislikes: 0 },
        },
      });
    }

    // Calculate average rating
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / reviews.length;

    // Calculate aspect ratings
    const aspectRatings = {
      comfort: {
        likes: reviews.filter((r) => r.comfort === 1).length,
        dislikes: reviews.filter((r) => r.comfort === 0).length,
      },
      entertainment: {
        likes: reviews.filter((r) => r.entertainment === 1).length,
        dislikes: reviews.filter((r) => r.entertainment === 0).length,
      },
      price: {
        likes: reviews.filter((r) => r.price === 1).length,
        dislikes: reviews.filter((r) => r.price === 0).length,
      },
      food: {
        likes: reviews.filter((r) => r.food === 1).length,
        dislikes: reviews.filter((r) => r.food === 0).length,
      },
      service: {
        likes: reviews.filter((r) => r.service === 1).length,
        dislikes: reviews.filter((r) => r.service === 0).length,
      },
    };

    res.json({
      route: route,
      averageRating: averageRating,
      totalReviews: reviews.length,
      aspectRatings: aspectRatings,
    });
  } catch (error) {
    console.error('Error fetching route statistics:', error);
    res.status(500).json({ error: 'Failed to fetch route statistics' });
  }
});

// Get user's reviews
app.get('/reviews/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [reviews] = await pool.execute(
      'SELECT * FROM reviews WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    const formattedReviews = reviews.map((review) => ({
      id: review.id.toString(),
      userId: review.user_id,
      flightNumber: review.flight_number,
      route: review.route,
      date: review.date,
      rating: review.rating,
      aspects: {
        comfort: review.comfort === 1,
        entertainment: review.entertainment === 1,
        price: review.price === 1,
        food: review.food === 1,
        service: review.service === 1,
      },
      comments: review.comments,
      createdAt: review.created_at,
    }));

    res.json(formattedReviews);
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    res.status(500).json({ error: 'Failed to fetch user reviews' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`FlightReview API server running on port ${PORT}`);
});

