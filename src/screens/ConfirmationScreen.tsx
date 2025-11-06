import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { RootStackParamList } from '../navigation/AppNavigator';
import { RouteStatistics } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type ConfirmationRouteProp = RouteProp<RootStackParamList, 'Confirmation'>;

export default function ConfirmationScreen() {
  const route = useRoute<ConfirmationRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { review, statistics } = route.params;
  const cardRef = useRef<View>(null);

  const handleDownload = async () => {
    try {
      if (!cardRef.current) return;

      const uri = await captureRef(cardRef.current, {
        format: 'png',
        quality: 1.0,
      });

      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(uri);
      } else {
        Alert.alert('Error', 'Sharing is not available on this device');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      Alert.alert('Error', 'Failed to share the confirmation card');
    }
  };

  const aspectLabels: Record<string, string> = {
    comfort: 'Comfort',
    entertainment: 'Entertainment',
    price: 'Price',
    food: 'Food',
    service: 'Service',
  };

  const getAspectPercentage = (likes: number, dislikes: number) => {
    const total = likes + dislikes;
    if (total === 0) return 0;
    return Math.round((likes / total) * 100);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Review Submitted!</Text>
      </View>

      <View ref={cardRef} style={styles.confirmationCard}>
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <Text style={styles.logoText}>FlightReview</Text>
        </View>

        {/* Confirmation Message */}
        <View style={styles.confirmationSection}>
          <Text style={styles.confirmationTitle}>Thank You!</Text>
          <Text style={styles.confirmationText}>
            Your review for {review.route} has been submitted successfully.
          </Text>
        </View>

        {/* Route Statistics */}
        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>Route Statistics</Text>
          <Text style={styles.routeName}>{statistics.route}</Text>

          <View style={styles.ratingContainer}>
            <Text style={styles.ratingValue}>
              {statistics.averageRating.toFixed(1)}
            </Text>
            <Text style={styles.ratingLabel}>Average Rating</Text>
            <Text style={styles.totalReviews}>
              Based on {statistics.totalReviews} review
              {statistics.totalReviews !== 1 ? 's' : ''}
            </Text>
          </View>

          {/* Aspect Breakdown */}
          <View style={styles.aspectsSection}>
            <Text style={styles.aspectsTitle}>Aspect Ratings</Text>
            {Object.entries(statistics.aspectRatings).map(
              ([aspect, stats]) => {
                const percentage = getAspectPercentage(
                  stats.likes,
                  stats.dislikes
                );
                return (
                  <View key={aspect} style={styles.aspectItem}>
                    <View style={styles.aspectHeader}>
                      <Text style={styles.aspectLabel}>
                        {aspectLabels[aspect]}
                      </Text>
                      <Text style={styles.aspectPercentage}>
                        {percentage}% liked
                      </Text>
                    </View>
                    <View style={styles.barContainer}>
                      <View
                        style={[
                          styles.barFill,
                          { width: `${percentage}%` },
                        ]}
                      />
                    </View>
                    <Text style={styles.aspectNumbers}>
                      {stats.likes} likes • {stats.dislikes} dislikes
                    </Text>
                  </View>
                );
              }
            )}
          </View>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.downloadButton}
          onPress={handleDownload}
        >
          <Text style={styles.downloadButtonText}>Share Card</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('FlightSearch')}
        >
          <Text style={styles.backButtonText}>Search Another Flight</Text>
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
  confirmationCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 30,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    letterSpacing: 2,
  },
  confirmationSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  confirmationTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  confirmationText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  statsSection: {
    marginTop: 20,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 10,
    textAlign: 'center',
  },
  routeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  ratingValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  ratingLabel: {
    fontSize: 18,
    color: '#666',
    marginTop: 5,
  },
  totalReviews: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  aspectsSection: {
    marginTop: 20,
  },
  aspectsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 15,
  },
  aspectItem: {
    marginBottom: 20,
  },
  aspectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  aspectLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  aspectPercentage: {
    fontSize: 14,
    color: '#666',
  },
  barContainer: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 5,
  },
  barFill: {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: 4,
  },
  aspectNumbers: {
    fontSize: 12,
    color: '#999',
  },
  actionsContainer: {
    padding: 20,
  },
  downloadButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

