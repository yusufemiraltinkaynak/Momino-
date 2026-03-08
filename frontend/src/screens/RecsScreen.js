import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';
import { useRecs } from '../context/RecsContext';
import { CATEGORIES, getRecsByCategory } from '../data/recommendations';

export default function RecsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const { profile } = useProfile();
  const { appointments } = useRecs();
  const childName = profile?.childName ?? 'Osman';
  const [activeCategory, setActiveCategory] = useState(0);
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  const filteredRecs = useMemo(() => {
    const byCategory = getRecsByCategory(activeCategory);
    const bookedRecIds = new Set(appointments.map((a) => a.recId));
    return byCategory.filter((r) => !bookedRecIds.has(r.id));
  }, [activeCategory, appointments]);

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { backgroundColor: cardBg, paddingTop: insets.top + 16 }]}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Öneriler</Text>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('RecsMenu')}>
          <MaterialIcons name="menu" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.filterLabel, { color: subText }]}>Kategori</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersRow}>
          {CATEGORIES.map((cat, i) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(i)}
              style={[
                styles.filterChip,
                activeCategory === i ? styles.filterChipActive : { backgroundColor: cardBg },
              ]}
            >
              <Text
                style={[styles.filterChipText, { color: activeCategory === i ? colors.white : textColor }]}
                numberOfLines={1}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={[styles.sectionTitle, { color: textColor }]}>{childName} için öneriler</Text>

        {filteredRecs.map((r) => (
          <View key={r.id} style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.cardTop}>
              <View style={styles.cardIcon}>
                {r.image ? (
                  <Image source={r.image} style={styles.cardImage} resizeMode="cover" />
                ) : (
                  <MaterialIcons name="business" size={28} color={colors.primary} />
                )}
              </View>
              <View style={styles.cardBody}>
                <View style={styles.cardCategoryWrap}>
                  <Text style={[styles.cardCategory, { color: colors.primary }]}>{r.category}</Text>
                  {r.online && (
                    <View style={styles.onlineBadge}>
                      <Text style={styles.onlineBadgeText}>Online</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.cardTitle, { color: textColor }]}>{r.title}</Text>
                <Text style={[styles.cardDesc, { color: subText }]} numberOfLines={2}>{r.desc}</Text>
                <View style={styles.locationRow}>
                  <MaterialIcons name="location-on" size={16} color={subText} />
                  <Text style={[styles.locationText, { color: subText }]}>{r.location}</Text>
                </View>
                <View style={styles.ratingRow}>
                  <MaterialIcons name="star" size={18} color={colors.amber?.[400] || colors.primary} />
                  <Text style={[styles.ratingText, { color: textColor }]}>{r.rating}</Text>
                </View>
              </View>
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.detailBtn} onPress={() => navigation.navigate('RecDetail', { recId: r.id })}>
                <Text style={styles.detailBtnText}>Detay Gör</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.contactBtn}
                onPress={() => navigation.navigate('RecBooking', { recId: r.id })}
              >
                <Text style={styles.contactBtnText}>Randevu Al</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.pastelPink,
  },
  headerTitle: { fontSize: 22, fontWeight: '700' },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 24 },
  filterLabel: { fontSize: 13, fontWeight: '600', marginBottom: 10 },
  filtersRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.pastelPink,
  },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterChipText: { fontSize: 14, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  card: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.pastelPink,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start' },
  cardIcon: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: colors.primary + '25',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  cardBody: { flex: 1 },
  cardCategoryWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  cardCategory: { fontSize: 12, fontWeight: '700' },
  onlineBadge: { backgroundColor: colors.primaryBlue + '40', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  onlineBadgeText: { fontSize: 11, fontWeight: '700', color: colors.primaryBlue },
  cardTitle: { fontSize: 18, fontWeight: '700' },
  cardDesc: { fontSize: 14, marginTop: 6, lineHeight: 20 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  locationText: { fontSize: 13 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  ratingText: { fontSize: 14, fontWeight: '700' },
  cardActions: { flexDirection: 'row', gap: 12, marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.slate[100] },
  detailBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: colors.primary + '25', alignItems: 'center' },
  detailBtnText: { fontSize: 14, fontWeight: '700', color: colors.primary },
  contactBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center' },
  contactBtnText: { fontSize: 14, fontWeight: '700', color: colors.white },
});
