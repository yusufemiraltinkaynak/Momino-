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
import { useCommunityNotifications } from '../context/CommunityNotificationsContext';
import { FRIENDS } from '../data/friends';
import AvatarIcon from '../components/AvatarIcon';

export default function NotificationsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const {
    pendingConnectionRequests,
    acceptedFriends,
    unreadByFriendId,
    acceptRequest,
    markAsRead,
    getUnreadFriendIds,
  } = useCommunityNotifications();

  const allFriends = [...FRIENDS, ...acceptedFriends];
  const unreadFriendIds = getUnreadFriendIds();
  const unreadFriends = allFriends.filter((f) => unreadByFriendId[f.id]);

  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  const handleViewMessage = (friendId) => {
    markAsRead(friendId);
    navigation.navigate('FriendConversation', { friendId });
  };

  const handleAcceptRequest = (profile) => {
    acceptRequest(profile);
  };

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Bildirimler</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {pendingConnectionRequests.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: textColor }]}>Gelen İstekler</Text>
            {pendingConnectionRequests.map((p) => (
              <View key={p.id} style={[styles.card, { backgroundColor: cardBg }]}>
                <View style={styles.cardRow}>
                  <AvatarIcon variant={p.avatarVariant} size={48} style={styles.avatar} borderColor={colors.primary + '33'} />
                  <View style={styles.cardBody}>
                    <Text style={[styles.name, { color: textColor }]}>{p.name}</Text>
                    <Text style={[styles.role, { color: subText }]}>{p.role} • {p.child}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={() => handleAcceptRequest(p)}
                >
                  <Text style={styles.acceptBtnText}>İsteği kabul et</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {unreadFriends.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: textColor, marginTop: 24 }]}>Okunmamış Mesajlar</Text>
            {unreadFriends.map((f) => (
              <View key={f.id} style={[styles.card, { backgroundColor: cardBg }]}>
                <View style={styles.cardRow}>
                  <AvatarIcon variant={f.avatarVariant} size={48} style={styles.avatar} borderColor={colors.primary + '33'} />
                  <View style={styles.cardBody}>
                    <Text style={[styles.name, { color: textColor }]}>{f.name}</Text>
                    <Text style={[styles.role, { color: subText }]}>Yeni mesajınız var</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.viewMsgBtn}
                  onPress={() => handleViewMessage(f.id)}
                >
                  <Text style={styles.viewMsgBtnText}>Mesajı görüntüle</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {pendingConnectionRequests.length === 0 && unreadFriends.length === 0 && (
          <View style={[styles.empty, { backgroundColor: cardBg }]}>
            <MaterialIcons name="notifications-none" size={48} color={subText} />
            <Text style={[styles.emptyText, { color: subText }]}>Yeni bildirim yok</Text>
          </View>
        )}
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
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  card: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { marginRight: 12 },
  cardBody: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700' },
  role: { fontSize: 13, marginTop: 2 },
  acceptBtn: { backgroundColor: colors.primary, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  acceptBtnText: { color: colors.white, fontSize: 14, fontWeight: '700' },
  viewMsgBtn: { borderWidth: 1, borderColor: colors.primary, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  viewMsgBtnText: { fontSize: 14, fontWeight: '700', color: colors.primary },
  empty: { padding: 32, borderRadius: 16, alignItems: 'center', marginTop: 24 },
  emptyText: { fontSize: 16, marginTop: 12 },
});
