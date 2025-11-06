import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { searchFlights } from '../services/flightService';
import { Flight, FlightSearchParams } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function FlightSearchScreen() {
  const [flightNumber, setFlightNumber] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const { logout } = useAuth();

  const handleSearch = async () => {
    if (!flightNumber || !date) {
      Alert.alert('Error', 'Please enter both flight number and date');
      return;
    }

    setLoading(true);
    try {
      const params: FlightSearchParams = {
        flightNumber: flightNumber.trim(),
        date: date,
      };
      const results = await searchFlights(params);
      setFlights(results);
      
      if (results.length === 0) {
        Alert.alert('No Results', 'No flights found for the given criteria');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to search flights');
    } finally {
      setLoading(false);
    }
  };

  const handleFlightPress = (flight: Flight) => {
    navigation.navigate('FlightDetails', { flight });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Flights</Text>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <TextInput
          style={styles.input}
          placeholder="Flight Number (e.g., AA123)"
          value={flightNumber}
          onChangeText={setFlightNumber}
          autoCapitalize="characters"
        />

        <TextInput
          style={styles.input}
          placeholder="Date (YYYY-MM-DD, e.g., 2024-11-15)"
          value={date}
          onChangeText={setDate}
          keyboardType="default"
        />

        <TouchableOpacity
          style={[styles.searchButton, loading && styles.disabled]}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.searchButtonText}>Search</Text>
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={flights}
        keyExtractor={(item, index) => item.ident + index}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.flightCard}
            onPress={() => handleFlightPress(item)}
          >
            <View style={styles.flightHeader}>
              <Text style={styles.flightNumber}>{item.ident}</Text>
              <Text style={styles.status}>{item.status || 'Scheduled'}</Text>
            </View>
            <View style={styles.flightRoute}>
              <Text style={styles.airport}>{item.origin}</Text>
              <Text style={styles.arrow}>→</Text>
              <Text style={styles.airport}>{item.destination}</Text>
            </View>
            {item.departureTime && (
              <Text style={styles.time}>
                Departure: {formatDate(item.departureTime)}
              </Text>
            )}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                Enter a flight number and date to search
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  logoutButton: {
    padding: 8,
  },
  logoutText: {
    color: '#007AFF',
    fontSize: 16,
  },
  searchSection: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  flightCard: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  flightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  flightNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  status: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  flightRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  airport: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  arrow: {
    fontSize: 18,
    marginHorizontal: 15,
    color: '#666',
  },
  time: {
    fontSize: 14,
    color: '#666',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

