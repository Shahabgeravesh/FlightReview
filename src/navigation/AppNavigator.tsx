import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';

import LoginScreen from '../screens/LoginScreen';
import FlightSearchScreen from '../screens/FlightSearchScreen';
import FlightDetailsScreen from '../screens/FlightDetailsScreen';
import ReviewScreen from '../screens/ReviewScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';

export type RootStackParamList = {
  Login: undefined;
  FlightSearch: undefined;
  FlightDetails: { flight: any };
  Review: { flight: any };
  Confirmation: { review: any; statistics: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="FlightSearch" component={FlightSearchScreen} />
            <Stack.Screen name="FlightDetails" component={FlightDetailsScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
            <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

