import * as SplashScreen from 'expo-splash-screen';
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Image, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { ProfileProvider, useProfile, DEMO_PROFILE } from './src/context/ProfileContext';
import ProfileSelectScreen from './src/screens/ProfileSelectScreen';
import ProfileFormScreen from './src/screens/ProfileFormScreen';
import GamesStack from './src/navigation/GamesStack';
import CommunityStack from './src/navigation/CommunityStack';
import AssistantScreen from './src/screens/AssistantScreen';
import { JoinedCommunitiesProvider } from './src/context/JoinedCommunitiesContext';
import { FriendsMessagesProvider } from './src/context/FriendsMessagesContext';
import { CommunityNotificationsProvider } from './src/context/CommunityNotificationsContext';
import RecsStack from './src/navigation/RecsStack';
import { RecsProvider } from './src/context/RecsContext';
import { CommunityPostsProvider } from './src/context/CommunityPostsContext';
import ProfileScreen from './src/screens/ProfileScreen';

import { colors } from './src/theme/colors';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const Tab = createBottomTabNavigator();

const TAB_LABELS = {
  Games: 'Oyunlar',
  Community: 'Topluluk',
  Assistant: 'AI Asistan',
  Recs: 'Öneriler',
  Profile: 'Profil',
};

function TabIcon({ name, focused }) {
  return (
    <MaterialIcons
      name={name}
      size={24}
      color={focused ? colors.primary : colors.slate[400]}
    />
  );
}

function AppContent() {
  const [isReady, setIsReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const { setProfile } = useProfile();

  useEffect(() => {
    async function prepare() {
      try {
        // Step 1: Hide native splash very quickly (200ms)
        await new Promise(resolve => setTimeout(resolve, 200));
        await SplashScreen.hideAsync();
        
        // Step 2: Show our custom splash (with "Momino" text) for 1000ms
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        // Step 3: Transition to main app
        setIsReady(true);
      }
    }
    prepare();
  }, []);

  const handleLogin = (role) => {
    // Anne: goes into the app as demo, Çocuk: can be expanded later
    if (role === 'mother' || role === 'kid') {
      setProfile(DEMO_PROFILE);
      setHasProfile(true);
      setIsLoggedIn(true);
    }
  };

  const handleProfileComplete = (data) => {
    setProfile(data);
    setHasProfile(true);
  };

  if (!isReady) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar style="dark" />
        <Image
          source={require('./assets/images/logo.png')}
          style={styles.splashLogo}
          resizeMode="contain"
        />
        <Text style={styles.splashText}>Momino</Text>
      </View>
    );
  }

  if (!isLoggedIn) {
    return (
      <SafeAreaProvider>
        <ProfileSelectScreen onSelectRole={handleLogin} />
      </SafeAreaProvider>
    );
  }

  if (!hasProfile) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <ProfileFormScreen onComplete={handleProfileComplete} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <JoinedCommunitiesProvider>
          <CommunityNotificationsProvider>
            <RecsProvider>
              <CommunityPostsProvider>
                <FriendsMessagesProvider>
                  <StatusBar style="dark" />
                  <Tab.Navigator
                    screenOptions={{
                      headerShown: false,
                      tabBarStyle: styles.tabBar,
                      tabBarShowLabel: true,
                      tabBarActiveTintColor: colors.primary,
                      tabBarInactiveTintColor: colors.slate[500],
                      tabBarItemStyle: styles.tabBarItem,
                      tabBarLabelStyle: styles.tabLabel,
                    }}
                  >
                    <Tab.Screen
                      name="Games"
                      component={GamesStack}
                      options={{
                        tabBarLabel: TAB_LABELS.Games,
                        tabBarIcon: ({ focused }) => (
                          <TabIcon name="sports-esports" focused={focused} />
                        ),
                      }}
                    />
                    <Tab.Screen
                      name="Community"
                      component={CommunityStack}
                      options={{
                        tabBarLabel: TAB_LABELS.Community,
                        tabBarIcon: ({ focused }) => (
                          <TabIcon name="groups" focused={focused} />
                        ),
                      }}
                    />
                    <Tab.Screen
                      name="Assistant"
                      component={AssistantScreen}
                      options={{
                        tabBarLabel: TAB_LABELS.Assistant,
                        tabBarIcon: ({ focused }) => (
                          <TabIcon name="smart-toy" focused={focused} />
                        ),
                      }}
                    />
                    <Tab.Screen
                      name="Recs"
                      component={RecsStack}
                      options={{
                        tabBarLabel: TAB_LABELS.Recs,
                        tabBarIcon: ({ focused }) => (
                          <TabIcon name="auto-awesome" focused={focused} />
                        ),
                      }}
                    />
                    <Tab.Screen
                      name="Profile"
                      component={ProfileScreen}
                      options={{
                        tabBarLabel: TAB_LABELS.Profile,
                        tabBarIcon: ({ focused }) => (
                          <TabIcon name="person" focused={focused} />
                        ),
                      }}
                    />
                  </Tab.Navigator>
                </FriendsMessagesProvider>
              </CommunityPostsProvider>
            </RecsProvider>
          </CommunityNotificationsProvider>
        </JoinedCommunitiesProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <ProfileProvider>
      <AppContent />
    </ProfileProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.cream,
    borderTopWidth: 1,
    borderTopColor: colors.pastelPink,
    paddingTop: 8,
    paddingBottom: 24,
    height: 72,
  },
  tabBarItem: {
    paddingHorizontal: 0,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  tabLabelBold: {
    fontWeight: '700',
  },
  // SPLASH
  splashContainer: {
    flex: 1,
    backgroundColor: '#f8f7f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  splashText: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 2,
    fontFamily: Platform.OS === 'ios' ? 'Avenir-Heavy' : 'sans-serif-medium',
  },
});
