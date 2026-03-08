import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getGameBySlug } from '../data/gamesByAge';

// ----- Meyve Avcısı (Go/No-Go) -----
function MeyveAvcisi({ onScore }) {
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [phase, setPhase] = useState('idle'); // idle | show | result

  const fruits = ['🍎', '🍊', '🍋', '🍇', '🍓'];
  const rotten = '🫒'; // çürük gibi görünsün

  const next = useCallback(() => {
    const isRotten = Math.random() < 0.25;
    const emoji = isRotten ? rotten : fruits[Math.floor(Math.random() * fruits.length)];
    setItems((prev) => [...prev.slice(-4), { id: Date.now(), emoji, isRotten }]);
    setPhase('show');
  }, []);

  useEffect(() => {
    if (phase === 'idle') return;
    const t = setTimeout(() => {
      setItems((prev) => prev.slice(1));
      setPhase('idle');
    }, 1500);
    return () => clearTimeout(t);
  }, [phase, items.length]);

  const handleTap = (item) => {
    if (item.isRotten) {
      setLives((l) => (l <= 1 ? 0 : l - 1));
      if (lives <= 1) {
        onScore?.(score);
        return;
      }
    } else {
      setScore((s) => s + 10);
    }
    setItems((prev) => prev.filter((i) => i.id !== item.id));
  };

  if (lives <= 0) {
    return (
      <View style={styles.gameResult}>
        <Text style={styles.gameResultTitle}>Oyun bitti!</Text>
        <Text style={styles.gameResultScore}>Puan: {score}</Text>
      </View>
    );
  }

  return (
    <View style={styles.miniGame}>
      <View style={styles.scoreRow}>
        <Text style={styles.scoreText}>Puan: {score}</Text>
        <Text style={styles.scoreText}>Can: {'❤️'.repeat(lives)}</Text>
      </View>
      <Text style={styles.gameHint}>Sadece taze meyvelere dokun. Çürük (🫒) gelirse dokunma!</Text>
      <View style={styles.fruitArea}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.fruitBtn, item.isRotten && styles.fruitRotten]}
            onPress={() => handleTap(item)}
          >
            <Text style={styles.fruitEmoji}>{item.emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.nextBtn} onPress={next}>
        <Text style={styles.nextBtnText}>Meyve getir</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----- Düşen Yıldız (Reaksiyon) -----
function DusenYildiz({ onScore }) {
  const [waiting, setWaiting] = useState(false);
  const [showStar, setShowStar] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [reactionMs, setReactionMs] = useState(null);

  const startRound = () => {
    setReactionMs(null);
    setShowStar(false);
    setWaiting(true);
    const delay = 1000 + Math.random() * 2000;
    const t = setTimeout(() => {
      setWaiting(false);
      setShowStar(true);
      setStartTime(Date.now());
    }, delay);
    return () => clearTimeout(t);
  };

  useEffect(() => {
    if (!waiting) return;
    const id = setTimeout(() => {}, 4000);
    return () => clearTimeout(id);
  }, [waiting]);

  const handleTap = () => {
    if (!showStar) return;
    const ms = Math.round(Date.now() - startTime);
    setReactionMs(ms);
    setShowStar(false);
    onScore?.(ms);
  };

  return (
    <View style={styles.miniGame}>
      <Text style={styles.gameHint}>Yıldız görününce hemen dokun!</Text>
      {waiting && !showStar && (
        <Text style={styles.waitText}>Hazır ol...</Text>
      )}
      <TouchableOpacity
        style={[styles.starArea, showStar && styles.starAreaActive]}
        onPress={handleTap}
        activeOpacity={1}
      >
        {showStar && <Text style={styles.starEmoji}>⭐</Text>}
      </TouchableOpacity>
      {reactionMs != null && (
        <Text style={styles.reactionText}>Reaksiyon: {reactionMs} ms</Text>
      )}
      <TouchableOpacity style={styles.nextBtn} onPress={startRound}>
        <Text style={styles.nextBtnText}>Tekrar oyna</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----- Sabırlı Kedi (Ödül geciktirme) -----
function SabirliKedi({ onScore }) {
  const [choice, setChoice] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [result, setResult] = useState(null);

  const handleWait = () => {
    setWaiting(true);
    setTimeout(() => {
      setResult({ points: 50, msg: 'Sabrettin! +50 puan 🎉' });
      setWaiting(false);
      onScore?.(50);
    }, 3000);
  };

  const handleNow = () => {
    setChoice('now');
    setResult({ points: 10, msg: 'Hemen aldın: +10 puan' });
    onScore?.(10);
  };

  if (waiting) {
    return (
      <View style={styles.miniGame}>
        <Text style={styles.gameHint}>3 saniye bekle, daha fazla puan kazanacaksın!</Text>
        <View style={styles.catWait}>
          <Text style={styles.catEmoji}>🐱</Text>
          <Text style={styles.catWaitText}>Bekliyor...</Text>
        </View>
      </View>
    );
  }

  if (result) {
    return (
      <View style={styles.miniGame}>
        <Text style={styles.gameResultScore}>{result.msg}</Text>
        <TouchableOpacity style={styles.nextBtn} onPress={() => { setResult(null); setChoice(null); }}>
          <Text style={styles.nextBtnText}>Tekrar oyna</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.miniGame}>
      <Text style={styles.gameHint}>Mamayı hemen alırsan az, beklersen çok puan!</Text>
      <View style={styles.catButtons}>
        <TouchableOpacity style={[styles.catBtn, styles.catBtnNow]} onPress={handleNow}>
          <Text style={styles.catBtnText}>Hemen al (10 puan)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.catBtn, styles.catBtnWait]} onPress={handleWait}>
          <Text style={styles.catBtnText}>Bekle (50 puan)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ----- Kayıp Eşya (Görsel arama - hedef renk) -----
function KayipEsya({ onScore }) {
  const [grid, setGrid] = useState([]);
  const [targetIdx, setTargetIdx] = useState(0);
  const [found, setFound] = useState(false);

  const gridColors = ['#e11d48', '#2563eb', '#16a34a', '#ca8a04', '#9333ea'];
  const targetColor = '#e11d48';

  const init = useCallback(() => {
    const n = 12;
    const idx = Math.floor(Math.random() * n);
    const arr = Array(n).fill(0).map((_, i) => (i === idx ? targetColor : gridColors[Math.floor(Math.random() * gridColors.length)]));
    setGrid(arr);
    setTargetIdx(idx);
    setFound(false);
  }, []);

  useEffect(() => { init(); }, []);

  const handleTap = (i) => {
    if (found) return;
    if (i === targetIdx) {
      setFound(true);
      onScore?.(100);
    }
  };

  if (grid.length === 0) return null;

  return (
    <View style={styles.miniGame}>
      <Text style={styles.gameHint}>Kırmızı topu bul ve dokun!</Text>
      <View style={styles.gridWrap}>
        {grid.map((c, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.gridItem, { backgroundColor: c }, found && i === targetIdx && styles.gridItemFound]}
            onPress={() => handleTap(i)}
          />
        ))}
      </View>
      {found && <Text style={styles.gameResultScore}>Buldun! +100 puan</Text>}
      <TouchableOpacity style={styles.nextBtn} onPress={init}>
        <Text style={styles.nextBtnText}>Yeniden</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----- Sualtı Kurtarma (Balık / köpekbalığı) -----
function SualtiKurtarma({ onScore }) {
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const spawn = useCallback(() => {
    const isShark = Math.random() < 0.3;
    setItems((prev) => [...prev.slice(-3), { id: Date.now(), isShark }]);
  }, []);

  useEffect(() => {
    const t = setInterval(spawn, 1800);
    return () => clearInterval(t);
  }, []);

  const handleTap = (item) => {
    if (item.isShark) {
      setLives((l) => (l <= 1 ? 0 : l - 1));
    } else {
      setScore((s) => s + 20);
    }
    setItems((prev) => prev.filter((i) => i.id !== item.id));
  };

  if (lives <= 0) {
    return (
      <View style={styles.gameResult}>
        <Text style={styles.gameResultTitle}>Oyun bitti!</Text>
        <Text style={styles.gameResultScore}>Puan: {score}</Text>
      </View>
    );
  }

  return (
    <View style={styles.miniGame}>
      <View style={styles.scoreRow}>
        <Text style={styles.scoreText}>Puan: {score}</Text>
        <Text style={styles.scoreText}>Can: {'❤️'.repeat(lives)}</Text>
      </View>
      <Text style={styles.gameHint}>Balıklara dokun, köpekbalığına dokunma!</Text>
      <View style={styles.fishArea}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.fishBtn}
            onPress={() => handleTap(item)}
          >
            <Text style={styles.fishEmoji}>{item.isShark ? '🦈' : '🐟'}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ----- Gece ve Gündüz (Stroop) -----
function GeceVeGunduz({ onScore }) {
  const [round, setRound] = useState(0);
  const [showSun, setShowSun] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const nextRound = useCallback(() => {
    const sun = Math.random() < 0.5;
    setShowSun(sun);
    setRound((r) => r + 1);
    setFeedback(null);
  }, []);

  useEffect(() => { nextRound(); }, []);

  const answer = (pressedSun) => {
    const correct = (showSun && !pressedSun) || (!showSun && pressedSun);
    if (correct) {
      setScore((s) => s + 20);
      setFeedback('Doğru!');
    } else {
      setFeedback('Yanlış – güneşte "Gündüz", ayda "Gece"');
    }
    setTimeout(nextRound, 800);
  };

  return (
    <View style={styles.miniGame}>
      <Text style={styles.gameHint}>Güneş görürsen "Gündüz", ay görürsen "Gece" bas!</Text>
      <View style={styles.stroopSymbol}>
        <Text style={styles.stroopEmoji}>{showSun ? '☀️' : '🌙'}</Text>
      </View>
      <View style={styles.stroopButtons}>
        <TouchableOpacity style={styles.stroopBtn} onPress={() => answer(true)}>
          <Text style={styles.stroopBtnText}>Gündüz</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.stroopBtn} onPress={() => answer(false)}>
          <Text style={styles.stroopBtnText}>Gece</Text>
        </TouchableOpacity>
      </View>
      {feedback && <Text style={styles.feedbackText}>{feedback}</Text>}
      <Text style={styles.scoreText}>Puan: {score}</Text>
    </View>
  );
}

// ----- Varsayılan: Kurallar + Demo butonu -----
function DefaultPlay({ game }) {
  const [played, setPlayed] = useState(false);
  return (
    <View style={styles.miniGame}>
      <View style={[styles.infoCard, styles.ruleCard]}>
        <Text style={styles.ruleTitle}>Amaç</Text>
        <Text style={styles.ruleText}>{game.aim}</Text>
        <Text style={styles.ruleTitle}>Ölçülen</Text>
        <Text style={styles.ruleText}>{game.measured}</Text>
        {game.academic && (
          <>
            <Text style={styles.ruleTitle}>Akademik temel</Text>
            <Text style={styles.ruleText}>{game.academic}</Text>
          </>
        )}
      </View>
      <TouchableOpacity
        style={styles.nextBtn}
        onPress={() => {
          setPlayed(true);
          Alert.alert('Oyun', 'Bu oyunun tam sürümü yakında eklenecek. Şimdilik kuralları uygulayarak evde oynayabilirsiniz!');
        }}
      >
        <Text style={styles.nextBtnText}>Oyunu dene (bilgi)</Text>
      </TouchableOpacity>
    </View>
  );
}

const PLAYABLE = {
  'meyve-avcisi': MeyveAvcisi,
  'dusen-yildiz': DusenYildiz,
  'sabirli-kedi': SabirliKedi,
  'kayip-esya': KayipEsya,
  'sualti-kurtarma': SualtiKurtarma,
  'gece-ve-gunduz': GeceVeGunduz,
};

export default function GamePlayScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { gameSlug } = route.params || {};
  const game = gameSlug ? getGameBySlug(gameSlug) : null;
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  if (!game) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.errorText, { color: textColor }]}>Oyun bulunamadı.</Text>
      </View>
    );
  }

  const PlayComponent = PLAYABLE[game.slug] || DefaultPlay;

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { backgroundColor: bg, paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>
          {game.title}
        </Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.infoCard, { backgroundColor: cardBg }]}>
          <Text style={[styles.subtitle, { color: subText }]}>{game.subtitle}</Text>
        </View>

        <View style={[styles.playArea, { backgroundColor: cardBg }]}>
          <PlayComponent game={game} onScore={() => {}} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.slate[200],
  },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  errorText: { padding: 20, fontSize: 16 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  infoCard: { borderRadius: 12, padding: 14, marginBottom: 16 },
  subtitle: { fontSize: 14, fontWeight: '600' },
  playArea: { borderRadius: 12, padding: 16, minHeight: 200 },
  miniGame: { alignItems: 'center', paddingVertical: 8 },
  gameHint: { fontSize: 14, color: colors.slate[600], marginBottom: 12, textAlign: 'center' },
  scoreRow: { flexDirection: 'row', gap: 16, marginBottom: 8 },
  scoreText: { fontSize: 16, fontWeight: '700', color: colors.primary },
  nextBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  nextBtnText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  gameResult: { alignItems: 'center', paddingVertical: 24 },
  gameResultTitle: { fontSize: 20, fontWeight: '700', color: colors.slate[800], marginBottom: 8 },
  gameResultScore: { fontSize: 18, fontWeight: '600', color: colors.primary, marginTop: 8 },
  fruitArea: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginVertical: 12 },
  fruitBtn: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#f0fdf4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fruitRotten: { backgroundColor: '#fef2f2' },
  fruitEmoji: { fontSize: 36 },
  starArea: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.slate[200],
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  starAreaActive: { backgroundColor: colors.primary + '40' },
  starEmoji: { fontSize: 56 },
  waitText: { fontSize: 18, color: colors.slate[500], marginVertical: 8 },
  reactionText: { fontSize: 16, fontWeight: '600', color: colors.primary, marginTop: 8 },
  catButtons: { flexDirection: 'row', gap: 12, marginTop: 12 },
  catBtn: { paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12 },
  catBtnNow: { backgroundColor: '#fecaca' },
  catBtnWait: { backgroundColor: '#bbf7d0' },
  catBtnText: { fontSize: 16, fontWeight: '700' },
  catWait: { alignItems: 'center', marginVertical: 24 },
  catEmoji: { fontSize: 48, marginBottom: 8 },
  catWaitText: { fontSize: 16, color: colors.slate[500] },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 16,
  },
  gridItem: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  gridItemFound: { borderWidth: 4, borderColor: colors.primary },
  fishArea: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginVertical: 12 },
  fishBtn: { padding: 12 },
  fishEmoji: { fontSize: 40 },
  stroopSymbol: { marginVertical: 20 },
  stroopEmoji: { fontSize: 64 },
  stroopButtons: { flexDirection: 'row', gap: 16, marginTop: 12 },
  stroopBtn: {
    backgroundColor: colors.primary + '30',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  stroopBtnText: { fontSize: 16, fontWeight: '700', color: colors.slate[800] },
  feedbackText: { marginTop: 8, fontSize: 14, color: colors.primary, fontWeight: '600' },
  ruleCard: { marginBottom: 8 },
  ruleTitle: { fontSize: 12, fontWeight: '700', color: colors.slate[500], marginTop: 10, marginBottom: 4 },
  ruleText: { fontSize: 14, color: colors.slate[700], lineHeight: 20 },
});
