import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RecsScreen from '../screens/RecsScreen';
import RecDetailScreen from '../screens/RecDetailScreen';
import RecBookingScreen from '../screens/RecBookingScreen';
import RecsMenuScreen from '../screens/RecsMenuScreen';
import MyInstitutionsScreen from '../screens/MyInstitutionsScreen';
import InstitutionChatScreen from '../screens/InstitutionChatScreen';
import MyAppointmentsScreen from '../screens/MyAppointmentsScreen';

const Stack = createNativeStackNavigator();

export default function RecsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="RecsHome" component={RecsScreen} />
      <Stack.Screen name="RecDetail" component={RecDetailScreen} />
      <Stack.Screen name="RecBooking" component={RecBookingScreen} />
      <Stack.Screen name="RecsMenu" component={RecsMenuScreen} />
      <Stack.Screen name="MyInstitutions" component={MyInstitutionsScreen} />
      <Stack.Screen name="InstitutionChat" component={InstitutionChatScreen} />
      <Stack.Screen name="MyAppointments" component={MyAppointmentsScreen} />
    </Stack.Navigator>
  );
}
