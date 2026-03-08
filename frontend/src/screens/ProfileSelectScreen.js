import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  StyleSheet,
  StatusBar,
} from 'react-native';

const ProfileSelectScreen = ({ onSelectRole }) => {
  const motherAnim = useRef(new Animated.Value(0)).current;
  const kidAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(-30)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Title fade in
    Animated.parallel([
      Animated.spring(titleAnim, {
        toValue: 0,
        friction: 6,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    // Mother bounce in
    setTimeout(() => {
      Animated.spring(motherAnim, {
        toValue: 1,
        friction: 4,
        tension: 60,
        useNativeDriver: true,
      }).start();
    }, 300);

    // Kid bounce in
    setTimeout(() => {
      Animated.spring(kidAnim, {
        toValue: 1,
        friction: 4,
        tension: 60,
        useNativeDriver: true,
      }).start();
    }, 500);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Title */}
      <Animated.View
        style={[
          styles.titleContainer,
          {
            transform: [{ translateY: titleAnim }],
            opacity: titleOpacity,
          },
        ]}
      >
        <Text style={styles.title}>Kim Oynuyor?</Text>
        <Text style={styles.subtitle}>Profil seçin</Text>
      </Animated.View>

      {/* Mother option */}
      <Animated.View style={{ transform: [{ scale: motherAnim }] }}>
        <TouchableOpacity
          style={styles.roleButton}
          onPress={() => onSelectRole('mother')}
          activeOpacity={0.8}
        >
          <Image
            source={require('../../assets/images/mother.png')}
            style={styles.roleImage}
            resizeMode="contain"
          />
          <Text style={styles.roleLabel}>Anne</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Kid option */}
      <Animated.View style={{ transform: [{ scale: kidAnim }] }}>
        <TouchableOpacity
          style={styles.roleButton}
          onPress={() => onSelectRole('kid')}
          activeOpacity={0.8}
        >
          <Image
            source={require('../../assets/images/kid.png')}
            style={styles.roleImage}
            resizeMode="contain"
          />
          <Text style={styles.roleLabel}>Çocuk</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFD54F',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#4E342E',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 15,
    color: '#795548',
    marginTop: 6,
    fontWeight: '500',
  },
  roleButton: {
    alignItems: 'center',
    marginVertical: 15,
  },
  roleImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  roleLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4E342E',
    marginTop: 8,
  },
});

export default ProfileSelectScreen;
