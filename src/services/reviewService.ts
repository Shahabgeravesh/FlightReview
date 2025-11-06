import { apiClient } from '../config/api';
import { Review, RouteStatistics } from '../types';

/**
 * Submit a flight review
 */
export const submitReview = async (review: Review): Promise<Review> => {
  try {
    const response = await apiClient.post('/reviews', review);
    return response.data;
  } catch (error) {
    console.error('Error submitting review:', error);
    throw new Error('Failed to submit review. Please try again.');
  }
};

/**
 * Get route statistics for a specific route
 */
export const getRouteStatistics = async (route: string): Promise<RouteStatistics> => {
  try {
    const response = await apiClient.get(`/reviews/statistics/${route}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching route statistics:', error);
    throw new Error('Failed to fetch route statistics.');
  }
};

/**
 * Get user's reviews
 */
export const getUserReviews = async (userId: string): Promise<Review[]> => {
  try {
    const response = await apiClient.get(`/reviews/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    throw new Error('Failed to fetch your reviews.');
  }
};

