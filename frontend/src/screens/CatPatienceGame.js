import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import ConfettiCannon from 'react-native-confetti-cannon';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';

const { width, height } = Dimensions.get('window');

// ========================
// Star Component
// ========================
const Star = ({ style, size = 3, animated = false, delay = 0 }) => {
  const opacity = useRef(new Animated.Value(animated ? 0.3 : 0.8)).current;

  useEffect(() => {
    if (animated) {
      const anim = Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 1500 + Math.random() * 1000,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.2,
            duration: 1500 + Math.random() * 1000,
            useNativeDriver: true,
          }),
        ])
      );
      anim.start();
      return () => anim.stop();
    }
  }, [animated]);

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: '#FFF9C4',
          opacity,
          shadowColor: '#FFF9C4',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: size,
        },
        style,
      ]}
    />
  );
};

// ========================
// Crescent Moon
// ========================
const Moon = () => (
  <View style={styles.moonContainer}>
    <View style={styles.moonOuter}>
      <View style={styles.moonInner} />
    </View>
    <View style={styles.moonGlow} />
  </View>
);

// ========================
// House Component
// ========================
const House = () => (
  <View style={styles.houseContainer}>
    <View style={styles.roofContainer}>
      <View style={styles.roofTriangle} />
    </View>
    <View style={styles.houseBody}>
      <View style={styles.windowFrame}>
        <View style={styles.windowGlow} />
        <View style={styles.windowCrossH} />
        <View style={styles.windowCrossV} />
      </View>
    </View>
  </View>
);

// ========================
// Food Bowl
// ========================
const FoodBowl = () => (
  <View style={styles.bowlContainer}>
    <View style={styles.bowl}>
      <View style={styles.bowlFood} />
      <View style={styles.pawPrint}>
        <Text style={styles.pawEmoji}>🐾</Text>
      </View>
    </View>
  </View>
);

// ========================
// Grass
// ========================
const Grass = () => (
  <View style={styles.grassContainer}>
    {Array.from({ length: 30 }).map((_, i) => (
      <View
        key={i}
        style={[
          styles.grassBlade,
          {
            left: i * (width / 30),
            height: 15 + Math.random() * 20,
            transform: [{ rotate: `${-10 + Math.random() * 20}deg` }],
          },
        ]}
      />
    ))}
  </View>
);

// ========================
// Cat Halo
// ========================
const CatHalo = ({ size = 140, children }) => {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.7,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const haloSize = size * 1.45;
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: haloSize,
          height: haloSize,
          borderRadius: haloSize / 2,
          backgroundColor: 'rgba(255, 215, 0, 0.12)',
          opacity: pulseAnim,
        }}
      />
      <Animated.View
        style={{
          position: 'absolute',
          width: haloSize * 0.82,
          height: haloSize * 0.82,
          borderRadius: (haloSize * 0.82) / 2,
          backgroundColor: 'rgba(255, 193, 7, 0.18)',
          opacity: pulseAnim,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: size * 1.15,
          height: size * 1.15,
          borderRadius: (size * 1.15) / 2,
          borderWidth: 2,
          borderColor: 'rgba(255, 215, 0, 0.25)',
          backgroundColor: 'rgba(255, 215, 0, 0.06)',
        }}
      />
      {children}
    </View>
  );
};

const stars = Array.from({ length: 50 }).map((_, i) => ({
  id: i,
  x: Math.random() * width,
  y: Math.random() * (height * 0.55),
  size: 1.5 + Math.random() * 3,
  animated: Math.random() > 0.4,
  delay: Math.random() * 2000,
}));

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const TIME_OPTIONS = [
  { label: '7 Saniye', value: 7 },
  { label: '1 Dakika', value: 60 },
  { label: '2 Dakika', value: 120 },
  { label: '3 Dakika', value: 180 },
];

export default function CatPatienceGame({ navigation }) {
  const { completedCount, setCompletedCount } = useProfile();
  const [gameState, setGameState] = useState('START'); // START, PLAYING, WIN, LOSE
  const [duration, setDuration] = useState(180);
  const [timeLeft, setTimeLeft] = useState(180);
  const progressAnim = useRef(new Animated.Value(1)).current;
  const catSwayAnim = useRef(new Animated.Value(0)).current;
  const catMoveAnim = useRef(new Animated.Value(0)).current;

  const catTranslateX = catMoveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -width * 0.45],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const startGame = (selectedTime) => {
    setDuration(selectedTime);
    setTimeLeft(selectedTime);
    setGameState('PLAYING');
    progressAnim.setValue(1);
    catMoveAnim.setValue(0);
  };

  useEffect(() => {
    if (gameState === 'PLAYING') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(catSwayAnim, { toValue: 3, duration: 1500, useNativeDriver: true }),
          Animated.timing(catSwayAnim, { toValue: -3, duration: 1500, useNativeDriver: true }),
        ])
      ).start();

      Animated.timing(catMoveAnim, {
        toValue: 1,
        duration: duration * 1000,
        useNativeDriver: true,
      }).start();

      Animated.timing(progressAnim, {
        toValue: 0,
        duration: duration * 1000,
        useNativeDriver: false,
      }).start();

      const interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setGameState('WIN');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [gameState, duration]);

  useEffect(() => {
    if (gameState === 'WIN') {
      if (completedCount < 4) {
        setCompletedCount(4);
      }
    }
  }, [gameState]);

  const handleTouch = () => {
    if (gameState === 'PLAYING') {
      setGameState('LOSE');
    }
  };

  const renderContent = () => {
    switch (gameState) {
      case 'START':
        return (
          <View style={styles.startContent}>
            <CatHalo size={140}>
              <Image source={require('../../assets/images/sad_cat.png')} style={styles.startCatImage} resizeMode="contain" />
            </CatHalo>
            <View style={styles.titleBubble}>
              <Text style={styles.titleText}>🐱 Kedi Sabır Oyunu</Text>
              <Text style={styles.subtitleText}>Kediye mamasını vermek için sabırla bekle!</Text>
            </View>
            <Text style={styles.selectTimeLabel}>⏱️ Süre Seç:</Text>
            <View style={styles.timeOptionsRow}>
              {TIME_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={[styles.timeOption, duration === opt.value && styles.timeOptionSelected]}
                  onPress={() => setDuration(opt.value)}
                >
                  <Text style={[styles.timeOptionText, duration === opt.value && styles.timeOptionTextSelected]}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.startButton} onPress={() => startGame(duration)}>
              <LinearGradient colors={['#4CAF50', '#388E3C']} style={styles.startButtonGradient}>
                <Text style={styles.startButtonText}>🎮 Oyunu Başlat!</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeBtnTop} onPress={() => navigation.goBack()}>
              <MaterialIcons name="close" size={28} color="#FFF" />
            </TouchableOpacity>
          </View>
        );
      case 'PLAYING':
        return (
          <>
            <View style={styles.instructionBubble}>
              <Text style={styles.instructionText}>
                Kediye mamasını vermek için {duration >= 60 ? Math.ceil(duration / 60) + ' dakika' : duration + ' saniye'} bekleyen çocuklar oyunu kazanır!
              </Text>
            </View>
            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
              <View style={styles.progressBarBg}>
                <Animated.View style={[styles.progressBarFill, { width: progressWidth }]} />
              </View>
            </View>
            <TouchableOpacity style={styles.touchArea} onPress={handleTouch} activeOpacity={1}>
              <Text style={styles.touchWarning}>⚠️ Ekrana dokunma! Sabırlı ol!</Text>
            </TouchableOpacity>
            <View style={styles.sceneContainer}>
              <House />
              <Animated.View style={[styles.gameCatContainer, { transform: [{ translateX: catTranslateX }, { translateX: catSwayAnim }] }]}>
                <CatHalo size={100}>
                  <Image source={require('../../assets/images/sad_cat.png')} style={styles.gameCatImage} resizeMode="contain" />
                </CatHalo>
              </Animated.View>
              <FoodBowl />
            </View>
          </>
        );
      case 'WIN':
        return (
          <View style={styles.winContent}>
            <Text style={styles.winText}>Kazandınız!!! 🎉</Text>
            <Text style={styles.winSubtext}>Harika! Çok sabırlısın!</Text>
            <CatHalo size={160}>
              <Image source={require('../../assets/images/happy_cat.png')} style={styles.winCatImage} resizeMode="contain" />
            </CatHalo>
            <TouchableOpacity style={styles.restartButton} onPress={() => setGameState('START')}>
              <LinearGradient colors={['#FFB300', '#FF8F00']} style={styles.startButtonGradient}>
                <Text style={styles.startButtonText}>🔄 Tekrar Oyna</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapButton} onPress={() => navigation.goBack()}>
              <Text style={styles.mapButtonText}>🗺️ Haritaya Dön</Text>
            </TouchableOpacity>
            <ConfettiCannon count={200} origin={{ x: width / 2, y: -20 }} autoStart={true} />
          </View>
        );
      case 'LOSE':
        return (
          <View style={styles.winContent}>
            <Text style={[styles.winText, { color: '#FF6B6B' }]}>Kaybettiniz! 😢</Text>
            <Text style={styles.winSubtext}>Ekrana dokundunuz! Bir daha deneyin!</Text>
            <CatHalo size={160}>
              <Image source={require('../../assets/images/sad_cat.png')} style={styles.winCatImage} resizeMode="contain" />
            </CatHalo>
            <TouchableOpacity style={styles.restartButton} onPress={() => setGameState('START')}>
              <LinearGradient colors={['#4CAF50', '#388E3C']} style={styles.startButtonGradient}>
                <Text style={styles.startButtonText}>🔄 Tekrar Dene</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={gameState === 'LOSE' ? ['#1a0a0a', '#3a1a1a'] : ['#0a1628', '#1a3a5c']} style={styles.fullScreen}>
        <StatusBar style="light" />
        {stars.map((star) => (
          <Star key={star.id} style={{ left: star.x, top: star.y }} size={star.size} animated={star.animated} delay={star.delay} />
        ))}
        <Moon />
        {renderContent()}
        <Grass />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  fullScreen: { flex: 1 },
  startContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  startCatImage: { width: 140, height: 140 },
  titleBubble: { backgroundColor: 'rgba(255,255,255,0.9)', padding: 20, borderRadius: 20, alignItems: 'center', marginVertical: 20 },
  titleText: { fontSize: 24, fontWeight: '900', color: '#4E342E' },
  subtitleText: { fontSize: 14, color: '#795548', textAlign: 'center', marginTop: 5 },
  selectTimeLabel: { color: '#FFF', fontSize: 16, fontWeight: '700', marginBottom: 10 },
  timeOptionsRow: { flexDirection: 'row', gap: 10, marginBottom: 30 },
  timeOption: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.2)' },
  timeOptionSelected: { backgroundColor: '#4CAF50' },
  timeOptionText: { color: '#FFF', fontWeight: 'bold' },
  timeOptionTextSelected: { color: '#FFF' },
  startButton: { width: '80%', height: 55, borderRadius: 27, overflow: 'hidden' },
  startButtonGradient: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  startButtonText: { color: '#FFF', fontSize: 18, fontWeight: '900' },
  closeBtnTop: { position: 'absolute', top: 50, right: 20 },

  instructionBubble: { position: 'absolute', top: 100, alignSelf: 'center', backgroundColor: 'rgba(255,255,255,0.9)', padding: 15, borderRadius: 15, width: '80%' },
  instructionText: { textAlign: 'center', fontWeight: '600' },
  timerContainer: { position: 'absolute', top: 220, alignSelf: 'center', alignItems: 'center' },
  timerText: { fontSize: 48, fontWeight: '900', color: '#FFF' },
  progressBarBg: { width: 200, height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4, marginTop: 10, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: colors.primary },
  touchArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  touchWarning: { color: 'rgba(255,255,255,0.4)', fontSize: 16, fontWeight: 'bold' },

  sceneContainer: { position: 'absolute', bottom: 100, width: '100%', height: 200, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingHorizontal: 20 },
  houseContainer: { width: 100, height: 100 },
  roofContainer: { width: '100%', height: 40, alignItems: 'center' },
  roofTriangle: { width: 0, height: 0, borderLeftWidth: 50, borderRightWidth: 50, borderBottomWidth: 40, borderBottomColor: '#8B4513' },
  houseBody: { width: '100%', height: 60, backgroundColor: '#D2B48C' },
  windowFrame: { width: 30, height: 30, backgroundColor: '#FFF', alignSelf: 'center', marginTop: 10, borderWidth: 2, borderColor: '#8B4513' },
  windowGlow: { flex: 1, backgroundColor: 'rgba(255,255,0,0.3)' },
  gameCatContainer: { marginBottom: 10 },
  gameCatImage: { width: 100, height: 100 },
  bowlContainer: { width: 60, height: 30 },
  bowl: { width: '100%', height: '100%', backgroundColor: '#FF7043', borderBottomLeftRadius: 15, borderBottomRightRadius: 15 },
  bowlFood: { width: '80%', height: '50%', backgroundColor: '#5D4037', alignSelf: 'center', marginTop: 5, borderRadius: 5 },

  winContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  winText: { fontSize: 32, fontWeight: '900', color: '#FFD700', marginBottom: 10 },
  winSubtext: { fontSize: 18, color: '#FFF', marginBottom: 30, textAlign: 'center' },
  winCatImage: { width: 160, height: 160 },
  restartButton: { width: '70%', height: 50, borderRadius: 25, overflow: 'hidden', marginTop: 40 },
  mapButton: { marginTop: 20 },
  mapButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },

  moonContainer: { position: 'absolute', top: 40, right: 40 },
  moonOuter: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFE082' },
  moonInner: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'transparent', position: 'absolute', left: -15, top: -5 },
  moonGlow: { position: 'absolute', width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255, 224, 130, 0.2)', top: -10, left: -10 },

  grassContainer: { position: 'absolute', bottom: 0, width: '100%', height: 40, flexDirection: 'row' },
  grassBlade: { position: 'absolute', bottom: 0, width: 4, backgroundColor: '#2E7D32', borderTopLeftRadius: 5, borderTopRightRadius: 5 },
});
