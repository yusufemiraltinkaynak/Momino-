import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useRecs } from '../context/RecsContext';

export default function MyInstitutionsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { myInstitutions: rawInstitutions } = useRecs();
  const myInstitutions = Array.isArray(rawInstitutions) ? rawInstitutions : [];
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Üyesi olduğum kurumlar</Text>
        <View style={styles.backBtn} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {myInstitutions.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: cardBg }]}>
            <MaterialIcons name="business" size={48} color={subText} />
            <Text style={[styles.emptyText, { color: subText }]}>Henüz üye olduğunuz kurum yok.</Text>
            <Text style={[styles.emptyHint, { color: subText }]}>Önerilerden randevu alarak kurumlara üye olabilirsiniz.</Text>
          </View>
        ) : (
          myInstitutions.map((inst) => (
            <TouchableOpacity
              key={inst.id}
              style={[styles.card, { backgroundColor: cardBg }]}
              onPress={() => navigation.navigate('InstitutionChat', { recId: inst.id, recTitle: inst.title })}
            >
              <View style={styles.cardIcon}>
                <MaterialIcons name="business" size={28} color={colors.primary} />
              </View>
              <View style={styles.cardBody}>
                <Text style={[styles.cardTitle, { color: textColor }]}>{inst.title}</Text>
                <Text style={[styles.cardCategory, { color: subText }]}>{inst.category}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={subText} />
            </TouchableOpacity>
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
  cardIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: colors.primary + '25', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700' },
  cardCategory: { fontSize: 13, marginTop: 2 },
  empty: { padding: 32, borderRadius: 16, alignItems: 'center', marginTop: 24 },
  emptyText: { fontSize: 16, marginTop: 12 },
  emptyHint: { fontSize: 13, marginTop: 8 },
});
