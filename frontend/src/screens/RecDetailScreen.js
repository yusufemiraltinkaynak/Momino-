import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getRecById } from '../data/recommendations';

export default function RecDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { recId } = route.params || {};
  const rec = recId ? getRecById(recId) : null;
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  if (!rec) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.error, { color: textColor }]}>Öneri bulunamadı.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>Detay</Text>
        <View style={styles.backBtn} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.category, { color: colors.primary }]}>{rec.category}</Text>
          <Text style={[styles.title, { color: textColor }]}>{rec.title}</Text>
          <View style={styles.metaRow}>
            <MaterialIcons name="location-on" size={18} color={subText} />
            <Text style={[styles.meta, { color: subText }]}>{rec.location}</Text>
          </View>
          <View style={styles.ratingRow}>
            <MaterialIcons name="star" size={20} color={colors.amber?.[400] || colors.primary} />
            <Text style={[styles.rating, { color: textColor }]}>{rec.rating}</Text>
          </View>
          <Text style={[styles.desc, { color: subText }]}>{rec.desc}</Text>
          <Text style={[styles.details, { color: textColor }]}>{rec.details || ''}</Text>
        </View>

        <Text style={[styles.sectionTitle, { color: textColor }]}>Kullanıcı yorumları</Text>
        {(rec.reviews || []).map((rev) => (
          <View key={rev.user + rev.date} style={[styles.reviewCard, { backgroundColor: cardBg }]}>
            <View style={styles.reviewHead}>
              <Text style={[styles.reviewUser, { color: textColor }]}>{rev.user}</Text>
              <View style={styles.starRow}>
                <MaterialIcons name="star" size={14} color={colors.amber?.[400] || colors.primary} />
                <Text style={[styles.reviewRating, { color: textColor }]}>{rev.rating}</Text>
              </View>
            </View>
            <Text style={[styles.reviewText, { color: subText }]}>{rev.text}</Text>
            <Text style={[styles.reviewDate, { color: subText }]}>{rev.date}</Text>
          </View>
        ))}
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  error: { padding: 20, fontSize: 16 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  card: { padding: 18, borderRadius: 16, marginBottom: 20, borderWidth: 1, borderColor: colors.primary + '20' },
  category: { fontSize: 12, fontWeight: '700', marginBottom: 4 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  meta: { fontSize: 14 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  rating: { fontSize: 16, fontWeight: '700' },
  desc: { fontSize: 14, marginBottom: 8 },
  details: { fontSize: 14, lineHeight: 22 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  reviewCard: { padding: 14, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.slate[200] },
  reviewHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  reviewUser: { fontSize: 14, fontWeight: '700' },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reviewRating: { fontSize: 13 },
  reviewText: { fontSize: 14, lineHeight: 20 },
  reviewDate: { fontSize: 12, marginTop: 6 },
});
