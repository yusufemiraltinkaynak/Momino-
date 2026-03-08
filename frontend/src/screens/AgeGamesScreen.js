import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { GAMES_BY_AGE } from '../data/gamesByAge';

const AGE_ICONS = {
  4: 'apple',
  5: 'psychology',
  6: 'auto-awesome',
  7: 'architecture',
};

export default function AgeGamesScreen({ route, navigation }) {
  const { age } = route.params || { age: 4 };
  const isDark = useColorScheme() === 'dark';
  const data = GAMES_BY_AGE[age];
  if (!data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Bu yaş grubu bulunamadı.</Text>
      </View>
    );
  }

  const insets = useSafeAreaInsets();
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { backgroundColor: bg, paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>
          {data.title} – Oyunlar
        </Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.themeCard, { backgroundColor: cardBg }]}>
          <View style={styles.themeRow}>
            <MaterialIcons name={AGE_ICONS[age] || 'sports-esports'} size={32} color={colors.primary} />
            <View style={styles.themeTextWrap}>
              <Text style={[styles.themeTitle, { color: textColor }]}>{data.theme}</Text>
              <Text style={[styles.themeDesc, { color: subText }]}>{data.description}</Text>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: textColor }]}>Oyunlar</Text>
        {data.games.map((game) => (
          <TouchableOpacity
            key={game.slug}
            style={[styles.gameCard, { backgroundColor: cardBg }]}
            onPress={() => navigation.navigate('GamePlay', { gameSlug: game.slug, age })}
            activeOpacity={0.8}
          >
            <View style={styles.gameIconWrap}>
              <MaterialIcons name="sports-esports" size={28} color={colors.primary} />
            </View>
            <View style={styles.gameInfo}>
              <Text style={[styles.gameTitle, { color: textColor }]}>{game.title}</Text>
              <Text style={[styles.gameSubtitle, { color: subText }]}>{game.subtitle}</Text>
              <Text style={[styles.gameAim, { color: subText }]} numberOfLines={2}>
                {game.aim}
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={colors.slate[400]} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { fontSize: 16, color: colors.slate[500] },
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
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  themeCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  themeRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  themeTextWrap: { flex: 1 },
  themeTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  themeDesc: { fontSize: 13, lineHeight: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  gameIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  gameInfo: { flex: 1 },
  gameTitle: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  gameSubtitle: { fontSize: 12, marginBottom: 4 },
  gameAim: { fontSize: 12, lineHeight: 18 },
});
