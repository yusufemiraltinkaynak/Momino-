import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CommunityScreen from '../screens/CommunityScreen';
import AllCommunitiesScreen from '../screens/AllCommunitiesScreen';
import CommunityDetailScreen from '../screens/CommunityDetailScreen';
import SendSingleMessageScreen from '../screens/SendSingleMessageScreen';
import FriendConversationScreen from '../screens/FriendConversationScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

const Stack = createNativeStackNavigator();

export default function CommunityStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="CommunityHome" component={CommunityScreen} />
      <Stack.Screen name="AllCommunities" component={AllCommunitiesScreen} />
      <Stack.Screen name="CommunityDetail" component={CommunityDetailScreen} />
      <Stack.Screen name="SendSingleMessage" component={SendSingleMessageScreen} />
      <Stack.Screen name="FriendConversation" component={FriendConversationScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
}
