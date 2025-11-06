import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { submitReview, getRouteStatistics } from '../services/reviewService';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Review, FlightAspect } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type ReviewRouteProp = RouteProp<RootStackParamList, 'Review'>;

export default function ReviewScreen() {
  const route = useRoute<ReviewRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuth();
  const { flight } = route.params;

  const [rating, setRating] = useState(0);
  const [aspects, setAspects] = useState<FlightAspect>({
    comfort: false,
    entertainment: false,
    price: false,
    food: false,
    service: false,
  });
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleAspect = (aspect: keyof FlightAspect) => {
    setAspects((prev) => ({
      ...prev,
      [aspect]: !prev[aspect],
    }));
  };

  const handleSubmit = async () => {
    if (rating === 0) {
      Alert.alert('Error', 'Please select a rating');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'You must be logged in to submit a review');
      return;
    }

    setLoading(true);
    try {
      const route = `${flight.origin}-${flight.destination}`;
      const reviewData: Review = {
        userId: user.id,
        flightNumber: flight.ident,
        route: route,
        date: flight.departureTime?.split(' ')[0] || new Date().toISOString().split('T')[0],
        rating: rating,
        aspects: aspects,
        comments: comments.trim() || undefined,
      };

      const submittedReview = await submitReview(reviewData);
      const statistics = await getRouteStatistics(route);

      navigation.navigate('Confirmation', {
        review: submittedReview,
        statistics: statistics,
      });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = () => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => setRating(star)}
            style={styles.starButton}
          >
            <Text style={[styles.star, star <= rating && styles.starFilled]}>
              ★
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const aspectLabels: Record<keyof FlightAspect, string> = {
    comfort: 'Comfort',
    entertainment: 'Entertainment',
    price: 'Price',
    food: 'Food',
    service: 'Service',
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Write a Review</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.flightInfo}>
          {flight.ident} - {flight.origin} → {flight.destination}
        </Text>

        <View style={styles.section}>
          <Text style={styles.label}>Overall Rating</Text>
          {renderStars()}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Flight Aspects</Text>
          <Text style={styles.subLabel}>Tap to like or dislike</Text>
          {Object.keys(aspects).map((aspect) => {
            const key = aspect as keyof FlightAspect;
            const isLiked = aspects[key];
            return (
              <TouchableOpacity
                key={aspect}
                style={[
                  styles.aspectButton,
                  isLiked && styles.aspectButtonLiked,
                ]}
                onPress={() => toggleAspect(key)}
              >
                <Text
                  style={[
                    styles.aspectText,
                    isLiked && styles.aspectTextLiked,
                  ]}
                >
                  {isLiked ? '✓' : '○'} {aspectLabels[key]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Comments (Optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Share your experience..."
            value={comments}
            onChangeText={setComments}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.disabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Submit Review</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  flightInfo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 20,
  },
  section: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  subLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },
  starButton: {
    padding: 5,
  },
  star: {
    fontSize: 40,
    color: '#ddd',
  },
  starFilled: {
    color: '#FFD700',
  },
  aspectButton: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },
  aspectButtonLiked: {
    backgroundColor: '#e8f5e9',
    borderColor: '#4caf50',
  },
  aspectText: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  aspectTextLiked: {
    color: '#4caf50',
    fontWeight: '600',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    minHeight: 100,
    marginTop: 10,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  disabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

