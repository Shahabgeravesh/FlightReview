import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Flight } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type FlightDetailsRouteProp = RouteProp<RootStackParamList, 'FlightDetails'>;

export default function FlightDetailsScreen() {
  const route = useRoute<FlightDetailsRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { flight } = route.params;

  const formatDateTime = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleWriteReview = () => {
    navigation.navigate('Review', { flight });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Flight Details</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.section}>
          <Text style={styles.label}>Flight Number</Text>
          <Text style={styles.value}>{flight.ident}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Route</Text>
          <Text style={styles.value}>
            {flight.origin} → {flight.destination}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Status</Text>
          <Text style={[styles.value, styles.status]}>
            {flight.status || 'Scheduled'}
          </Text>
        </View>

        {flight.aircraftType && (
          <View style={styles.section}>
            <Text style={styles.label}>Aircraft Type</Text>
            <Text style={styles.value}>{flight.aircraftType}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.label}>Departure Time</Text>
          <Text style={styles.value}>{formatDateTime(flight.departureTime)}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Arrival Time</Text>
          <Text style={styles.value}>{formatDateTime(flight.arrivalTime)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.reviewButton} onPress={handleWriteReview}>
        <Text style={styles.reviewButtonText}>Write a Review</Text>
      </TouchableOpacity>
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
  section: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  value: {
    fontSize: 18,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  status: {
    textTransform: 'capitalize',
  },
  reviewButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  reviewButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

