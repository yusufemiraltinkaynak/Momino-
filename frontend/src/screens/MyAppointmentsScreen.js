import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useRecs } from '../context/RecsContext';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export default function MyAppointmentsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { appointments } = useRecs();
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  const sorted = [...appointments].sort((a, b) => {
    const da = new Date(a.date + 'T' + a.time);
    const db = new Date(b.date + 'T' + b.time);
    return da - db;
  });

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Randevularım</Text>
        <View style={styles.backBtn} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {sorted.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: cardBg }]}>
            <MaterialIcons name="event" size={48} color={subText} />
            <Text style={[styles.emptyText, { color: subText }]}>Henüz randevunuz yok.</Text>
            <Text style={[styles.emptyHint, { color: subText }]}>Öneriler sekmesinden Randevu Al ile randevu oluşturabilirsiniz.</Text>
          </View>
        ) : (
          sorted.map((apt) => (
            <View key={apt.id} style={[styles.card, { backgroundColor: cardBg }]}>
              <View style={styles.cardIcon}>
                <MaterialIcons name="event" size={24} color={colors.primary} />
              </View>
              <View style={styles.cardBody}>
                <Text style={[styles.cardTitle, { color: textColor }]}>{apt.recTitle}</Text>
                <Text style={[styles.cardDate, { color: subText }]}>{formatDate(apt.date)}</Text>
                <Text style={[styles.cardTime, { color: colors.primary }]}>{apt.time} (30 dk)</Text>
              </View>
            </View>
          ))
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.primary + '20' },
  cardIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: colors.primary + '25', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700' },
  cardDate: { fontSize: 14, marginTop: 4 },
  cardTime: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  empty: { padding: 32, borderRadius: 16, alignItems: 'center', marginTop: 24 },
  emptyText: { fontSize: 16, marginTop: 12 },
  emptyHint: { fontSize: 13, marginTop: 8 },
});
