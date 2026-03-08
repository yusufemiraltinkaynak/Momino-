import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Pressable,
  Text,
  Dimensions,
  Modal,
  TouchableOpacity,
  Animated,
} from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';

const { width: SW, height: SH } = Dimensions.get('window');

// ── Assets ──
const SCENES = [
  require('../../assets/images/scene1.png'),
  require('../../assets/images/scene2.png'),
  require('../../assets/images/scene3.png'),
];
const OZI_IMG = require('../../assets/images/ozi.png');

// ── Ozi's REAL positions inside each scene image (%, %) ──
const OZI_POSITIONS = [
  // Scene 1
  { x: 0.72, y: 0.89, hitW: 0.16, hitH: 0.08 },
  // Scene 2
  { x: 0.38, y: 0.54, hitW: 0.14, hitH: 0.07 },
  // Scene 3
  { x: 0.36, y: 0.77, hitW: 0.14, hitH: 0.07 },
];

// ── Level config ──
const LEVELS = [
  { scene: 0, label: 'Seviye 1' },
  { scene: 1, label: 'Seviye 2' },
  { scene: 2, label: 'Seviye 3' },
];

export default function FindOziGame({ navigation }) {
  const { completedCount, setCompletedCount } = useProfile();
  const [levelIdx, setLevelIdx] = useState(0);
  const [found, setFound] = useState(false);
  const [showWin, setShowWin] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [hintActive, setHintActive] = useState(false);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [timer, setTimer] = useState(60);
  const [wrongFlash, setWrongFlash] = useState(false);

  const level = LEVELS[levelIdx];
  const ozi = OZI_POSITIONS[level.scene];

  // ── Standard Animated API ──
  const sceneShake = useRef(new Animated.Value(0)).current;
  const sparkleScale = useRef(new Animated.Value(0)).current;
  const sparkleOpacity = useRef(new Animated.Value(0)).current;

  // ── Timer ──
  useEffect(() => {
    if (found || gameComplete) return;
    if (timer <= 0) {
      // Time's up logic could be added here
      return;
    }
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, found, gameComplete]);

  // ── Handlers ──
  const handleFoundOzi = useCallback(() => {
    if (found) return;
    setFound(true);

    // Sparkle animation
    sparkleScale.setValue(0.5);
    sparkleOpacity.setValue(1);
    
    Animated.parallel([
      Animated.timing(sparkleScale, {
        toValue: 2.5,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(sparkleOpacity, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();

    setTimeout(() => setShowWin(true), 500);
  }, [found]);

  const handleWrongTap = useCallback(() => {
    if (found) return;
    setWrongFlash(true);
    setTimeout(() => setWrongFlash(false), 250);

    // Shake animation
    Animated.sequence([
      Animated.timing(sceneShake, { toValue: -5, duration: 40, useNativeDriver: true }),
      Animated.timing(sceneShake, { toValue: 5, duration: 40, useNativeDriver: true }),
      Animated.timing(sceneShake, { toValue: -3, duration: 40, useNativeDriver: true }),
      Animated.timing(sceneShake, { toValue: 3, duration: 40, useNativeDriver: true }),
      Animated.timing(sceneShake, { toValue: 0, duration: 40, useNativeDriver: true }),
    ]).start();
  }, [found]);

  const handleNextLevel = useCallback(() => {
    if (levelIdx < LEVELS.length - 1) {
      setLevelIdx((i) => i + 1);
      setFound(false);
      setShowWin(false);
      setTimer(60);
      setHintActive(false);
      sparkleScale.setValue(0);
      sparkleOpacity.setValue(0);
    } else {
      setGameComplete(true);
      setShowWin(false);
      if (completedCount < 5) {
        setCompletedCount(5);
      }
    }
  }, [levelIdx]);

  const handleRestart = useCallback(() => {
    setLevelIdx(0);
    setFound(false);
    setShowWin(false);
    setGameComplete(false);
    setHintsLeft(3);
    setHintActive(false);
    setTimer(60);
    sparkleScale.setValue(0);
    sparkleOpacity.setValue(0);
  }, []);

  const handleHint = useCallback(() => {
    if (hintsLeft <= 0 || hintActive || found) return;
    setHintsLeft((h) => h - 1);
    setHintActive(true);
    setTimeout(() => setHintActive(false), 2500);
  }, [hintsLeft, hintActive, found]);

  const fmt = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const oziLeft = ozi.x * SW - (ozi.hitW * SW) / 2;
  const oziTop = ozi.y * SH - (ozi.hitH * SH) / 2;
  const oziW = ozi.hitW * SW;
  const oziH = ozi.hitH * SH;

  return (
    <View style={styles.root}>
      <Animated.View style={[styles.sceneFull, { transform: [{ translateX: sceneShake }] }]}>
        <Pressable onPress={handleWrongTap} style={styles.sceneFull}>
          <Image source={SCENES[level.scene]} style={styles.sceneImg} resizeMode="cover" />
        </Pressable>

        {!found && (
          <Pressable
            onPress={handleFoundOzi}
            style={[
              styles.oziHitbox,
              { left: oziLeft, top: oziTop, width: oziW, height: oziH },
            ]}
          />
        )}

        {found && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.sparkleRing,
              {
                left: ozi.x * SW - 50,
                top: ozi.y * SH - 50,
                transform: [{ scale: sparkleScale }],
                opacity: sparkleOpacity,
              },
            ]}
          />
        )}

        {hintActive && !found && (
          <View
            pointerEvents="none"
            style={[
              styles.hintGlow,
              {
                left: ozi.x * SW - 50,
                top: ozi.y * SH - 50,
              },
            ]}
          />
        )}
      </Animated.View>

      {wrongFlash && <View style={styles.wrongFlash} pointerEvents="none" />}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.hud}>
          <View style={styles.badgeRed}>
            <Text style={styles.badgeText}>{level.label}</Text>
          </View>
          <View style={styles.badgeTeal}>
            <Text style={styles.badgeText}>⏱ {fmt(timer)}</Text>
          </View>
          <Pressable
            style={[styles.badgeYellow, hintsLeft === 0 && { opacity: 0.45 }]}
            onPress={handleHint}
            disabled={hintsLeft === 0 || found}
          >
            <Text style={styles.hintText}>💡 İpucu ({hintsLeft})</Text>
          </Pressable>
        </View>
      </View>

      {showWin && (
        <ConfettiCannon count={200} origin={{ x: SW / 2, y: -20 }} fadeOut fallSpeed={3000} />
      )}

      <Modal visible={showWin} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Image source={OZI_IMG} style={styles.modalOzi} resizeMode="contain" />
            <Text style={styles.cardTitle}>Ozi'yi buldun! 🎉</Text>
            <Pressable style={styles.cardBtn} onPress={handleNextLevel}>
              <Text style={styles.cardBtnTxt}>
                {levelIdx < LEVELS.length - 1 ? 'Sonraki Seviye →' : 'Bitir 🏆'}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={gameComplete} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Image source={OZI_IMG} style={styles.modalOziBig} resizeMode="contain" />
            <Text style={styles.cardTitle}>Tebrikler! 🥳</Text>
            <Text style={styles.cardSub}>Tüm odalarda Ozi'yi buldun!</Text>
            <Pressable style={styles.cardBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.cardBtnTxt}>Haritaya Dön 🏁</Text>
            </Pressable>
            <TouchableOpacity onPress={handleRestart} style={{ marginTop: 15 }}>
              <Text style={{ color: colors.primary, fontWeight: '700' }}>Tekrar Oyna 🔄</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFF5E1' },
  sceneFull: { flex: 1 },
  sceneImg: { width: '100%', height: '100%' },
  oziHitbox: { position: 'absolute', zIndex: 6 },
  sparkleRing: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFD700',
    zIndex: 7,
  },
  hintGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FFD700',
    backgroundColor: 'rgba(255, 215, 0, 0.25)',
    zIndex: 5,
  },
  wrongFlash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 100, 100, 0.12)',
    zIndex: 20,
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 16,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  hud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeRed: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2.5,
    borderColor: '#FFF',
  },
  badgeTeal: {
    backgroundColor: '#4ECDC4',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2.5,
    borderColor: '#FFF',
  },
  badgeYellow: {
    backgroundColor: '#FFE66D',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2.5,
    borderColor: '#FFF',
  },
  badgeText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  hintText: { color: '#555', fontWeight: 'bold', fontSize: 14 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 28,
    padding: 32,
    alignItems: 'center',
    width: SW * 0.82,
  },
  modalOzi: { width: 90, height: 90, marginBottom: 12 },
  modalOziBig: { width: 120, height: 120, marginBottom: 12 },
  cardTitle: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  cardSub: { fontSize: 16, color: '#666', marginBottom: 18 },
  cardBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 24,
    marginTop: 8,
  },
  cardBtnTxt: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});
