import React, { useState } from 'react';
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
import { useJoinedCommunities } from '../context/JoinedCommunitiesContext';
import { getAllCommunities } from '../data/communities';

export default function AllCommunitiesScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { isJoined, joinCommunity } = useJoinedCommunities();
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
        <Text style={[styles.headerTitle, { color: textColor }]}>Tüm Anneler Toplulukları</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {getAllCommunities().map((c) => {
          const joined = isJoined(c.id);
          return (
            <View key={c.id} style={[styles.card, { backgroundColor: cardBg }]}>
              <View style={styles.cardLeft}>
                <View style={[styles.cardIcon, c.isCompany && styles.cardIconLogo]}>
                  <MaterialIcons name={c.icon || 'group'} size={c.isCompany ? 26 : 28} color={colors.primary} />
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardName, { color: textColor }]}>{c.name}</Text>
                  {c.isCompany && (
                    <Text style={[styles.cardHint, { color: subText }]}>Katılmak için şirket kodu gerekir</Text>
                  )}
                </View>
              </View>
              <View style={styles.cardActions}>
                {joined ? (
                  <View style={styles.katildiBadge}>
                    <Text style={styles.katildiText}>Katıldı</Text>
                  </View>
                ) : !c.isCompany ? (
                  <TouchableOpacity
                    style={styles.katilBtn}
                    onPress={() => joinCommunity(c.id)}
                  >
                    <Text style={styles.katilBtnText}>Katıl</Text>
                  </TouchableOpacity>
                ) : null}
                <TouchableOpacity
                  style={styles.goruntuleBtn}
                  onPress={() => navigation.navigate('CommunityDetail', { communityId: c.id })}
                >
                  <Text style={styles.goruntuleText}>Görüntüle</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
        <View style={{ height: 40 }} />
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
  },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  cardIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary + '25',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardIconLogo: { borderRadius: 12 },
  cardBody: { flex: 1 },
  cardName: { fontSize: 16, fontWeight: '700' },
  cardHint: { fontSize: 12, marginTop: 4 },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  katildiBadge: { backgroundColor: colors.success + '30', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  katildiText: { fontSize: 13, fontWeight: '700', color: colors.success },
  katilBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: colors.primary + '30' },
  katilBtnText: { fontSize: 13, fontWeight: '700', color: colors.primary },
  goruntuleBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: colors.primary },
  goruntuleText: { fontSize: 14, fontWeight: '700', color: colors.white },
});
