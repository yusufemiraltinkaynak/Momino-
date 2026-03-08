import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GamesScreen from '../screens/GamesScreen';
import AgeGamesScreen from '../screens/AgeGamesScreen';
import GamePlayScreen from '../screens/GamePlayScreen';
import CatPatienceGame from '../screens/CatPatienceGame';
import FindOziGame from '../screens/FindOziGame';

const Stack = createNativeStackNavigator();

export default function GamesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="GamesHome" component={GamesScreen} />
      <Stack.Screen name="AgeGames" component={AgeGamesScreen} />
      <Stack.Screen name="GamePlay" component={GamePlayScreen} />
      <Stack.Screen name="CatPatienceGame" component={CatPatienceGame} />
      <Stack.Screen name="FindOziGame" component={FindOziGame} />
    </Stack.Navigator>
  );
}
