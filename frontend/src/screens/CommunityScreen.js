import React, { useState, useMemo } from 'react';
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
import AvatarIcon from '../components/AvatarIcon';
import { useJoinedCommunities } from '../context/JoinedCommunitiesContext';
import { MAIN_GROUPS, getJoinedCommunities } from '../data/communities';
import { FRIENDS, getLastMessage, getMessagesWithFriend } from '../data/friends';
import { useFriendsMessages } from '../context/FriendsMessagesContext';
import { useCommunityNotifications } from '../context/CommunityNotificationsContext';
import { RECOMMENDED_POOL, pickThreeRecommendations } from '../data/recommendedPool';

const TABS = ['Keşfet', 'Gruplarım', 'Arkadaşlarım', 'İstek gönderilen'];

export default function CommunityScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState(0);
  const [connectionRequestSentIds, setConnectionRequestSentIds] = useState([]);
  const [messageSentToIds, setMessageSentToIds] = useState([]);
  const [displayedRecommendationIds, setDisplayedRecommendationIds] = useState(() =>
    pickThreeRecommendations([])
  );
  const [connectedJustNowId, setConnectedJustNowId] = useState(null);
  const { isJoined, joinedIds } = useJoinedCommunities();
  const { getExtraMessages } = useFriendsMessages();
  const { acceptedFriends, pendingConnectionRequests, getUnreadFriendIds } = useCommunityNotifications();
  const joinedList = getJoinedCommunities(joinedIds || []);
  const isDark = useColorScheme() === 'dark';
  const notificationCount = pendingConnectionRequests.length + getUnreadFriendIds().length;

  const displayedProfiles = useMemo(
    () =>
      RECOMMENDED_POOL.filter(
        (p) => displayedRecommendationIds.includes(p.id) && !connectionRequestSentIds.includes(p.id)
      ),
    [displayedRecommendationIds, connectionRequestSentIds]
  );

  const refreshRecommendations = () => {
    setDisplayedRecommendationIds(pickThreeRecommendations(connectionRequestSentIds));
  };

  const allFriendsList = useMemo(() => [...FRIENDS, ...acceptedFriends], [acceptedFriends]);
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.backgroundDark : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[500];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { backgroundColor: bg, paddingTop: insets.top + 16 }]}>
        <View style={styles.headerRow}>
          <MaterialIcons name="diversity-3" size={28} color={colors.primary} />
          <Text style={[styles.headerTitle, { color: textColor }]}>Topluluk</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Notifications')}>
            <MaterialIcons name="notifications" size={24} color={colors.primary} />
            {notificationCount > 0 && (
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>{notificationCount > 99 ? '99+' : notificationCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.tabs, { borderBottomColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(i)}
            style={[styles.tab, i === activeTab && styles.tabActive]}
          >
            <Text
              style={[
                styles.tabText,
                { color: i === activeTab ? colors.primary : subText },
                i === activeTab && styles.tabTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {activeTab === 0 && (
          <>
            <View style={styles.sectionHead}>
              <Text style={[styles.sectionTitle, { color: textColor }]}>Topluluk Grupları</Text>
              <TouchableOpacity onPress={() => navigation.navigate('AllCommunities')}>
                <Text style={styles.seeAll}>Tümünü Gör</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.groupsScroll}>
              {MAIN_GROUPS.map((g) => {
                const joined = isJoined(g.id);
                const iconName = g.icon || 'group';
                return (
                  <TouchableOpacity
                    key={g.id}
                    style={styles.groupItem}
                    onPress={() => navigation.navigate('CommunityDetail', { communityId: g.id })}
                    activeOpacity={0.8}
                  >
                    <View style={[
                      styles.groupCircle,
                      joined && styles.groupCircleSelected,
                      g.isCompany && styles.groupCircleLogo,
                    ]}>
                      <MaterialIcons
                        name={iconName}
                        size={g.isCompany ? 32 : 36}
                        color={colors.primary}
                      />
                    </View>
                    <Text style={[styles.groupName, { color: textColor }]} numberOfLines={2}>
                      {g.name}
                    </Text>
                    {joined ? (
                      <View style={styles.katildiWrap}>
                        <Text style={styles.katildiText}>Katıldı</Text>
                      </View>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.sectionTitleRow}>
              <Text style={[styles.sectionTitle, { color: textColor, marginTop: 24, marginBottom: 0, paddingHorizontal: 0 }]}>
                Sizin İçin Önerilen Anneler
              </Text>
              <TouchableOpacity style={styles.yenileBtn} onPress={refreshRecommendations}>
                <MaterialIcons name="refresh" size={20} color={colors.primary} />
                <Text style={styles.yenileBtnText}>Yenile</Text>
              </TouchableOpacity>
            </View>
            <View style={{ height: 16 }} />
            {displayedProfiles.map((p) => {
              const connectionSent = connectionRequestSentIds.includes(p.id);
              const messageSent = messageSentToIds.includes(p.id);
              const showConnectedJustNow = connectionSent && connectedJustNowId === p.id;
              return (
                <View key={p.id} style={[styles.profileCard, { backgroundColor: cardBg }]}>
                  <View style={styles.profileHeader}>
                    <View style={styles.profileRow}>
                      <AvatarIcon variant={p.avatarVariant} image={p.image} size={56} style={styles.profileAvatar} borderColor={colors.primary + '33'} />
                      <View>
                        <Text style={[styles.profileName, { color: textColor }]}>{p.name}</Text>
                        <Text style={[styles.profileRole, { color: subText }]}>{p.role}</Text>
                      </View>
                    </View>
                    <View style={styles.matchBadge}>
                      <Text style={styles.matchText}>%{p.match} EŞLEŞME</Text>
                    </View>
                  </View>
                  <View style={[styles.childBox, { backgroundColor: colors.primary + '15' }]}>
                    <MaterialIcons name="child-care" size={22} color={colors.primary} />
                    <View>
                      <Text style={[styles.childName, { color: textColor }]}>{p.child}</Text>
                      <Text style={[styles.childTrait, { color: subText }]}>Özellik: {p.trait}</Text>
                    </View>
                  </View>
                  <View style={styles.profileActions}>
                    {showConnectedJustNow ? (
                      <View style={[styles.connectBtnDone, { borderColor: colors.primary + '44' }]}>
                        <Text style={[styles.connectBtnDoneText, { color: subText }]}>Bağlantı kuruldu</Text>
                      </View>
                    ) : !connectionSent ? (
                      <TouchableOpacity
                        style={styles.connectBtn}
                        onPress={() => {
                          setConnectionRequestSentIds((prev) => [...prev, p.id]);
                          setConnectedJustNowId(p.id);
                          setTimeout(() => setConnectedJustNowId(null), 2000);
                        }}
                      >
                        <Text style={styles.connectBtnText}>Bağlantı Kur</Text>
                      </TouchableOpacity>
                    ) : null}
                    <TouchableOpacity
                      style={[styles.messageBtn, messageSent && styles.messageBtnDisabled]}
                      onPress={() => {
                        if (messageSent) return;
                        navigation.navigate('SendSingleMessage', {
                          profile: p,
                          onMessageSent: () => setMessageSentToIds((prev) => [...prev, p.id]),
                        });
                      }}
                      disabled={messageSent}
                    >
                      <Text style={[styles.messageBtnText, { color: messageSent ? subText : colors.primary }]}>
                        {messageSent ? 'Mesaj gönderildi' : 'Mesaj'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </>
        )}

        {activeTab === 1 && (
          <>
            <Text style={[styles.sectionTitle, { color: textColor, marginBottom: 16, paddingHorizontal: 16 }]}>Katıldığım Topluluklar</Text>
            {joinedList.length === 0 ? (
              <View style={[styles.emptyCard, { backgroundColor: cardBg }]}>
                <MaterialIcons name="group-off" size={48} color={subText} />
                <Text style={[styles.emptyText, { color: subText }]}>Henüz bir topluluğa katılmadınız.</Text>
                <Text style={[styles.emptyHint, { color: subText }]}>Keşfet sekmesinden topluluklara katılabilirsiniz.</Text>
              </View>
            ) : (
              joinedList.map((c) => (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.joinedCard, { backgroundColor: cardBg }]}
                  onPress={() => navigation.navigate('CommunityDetail', { communityId: c.id })}
                >
                  <View style={[
                    styles.joinedIconWrap,
                    c.isCompany && styles.joinedIconLogo,
                  ]}>
                    <MaterialIcons
                      name={c.icon || 'group'}
                      size={c.isCompany ? 28 : 32}
                      color={colors.primary}
                    />
                  </View>
                  <View style={styles.joinedBody}>
                    <Text style={[styles.joinedName, { color: textColor }]}>{c.name}</Text>
                    <View style={styles.katildiBadgeSmall}>
                      <Text style={styles.katildiBadgeText}>Katıldı</Text>
                    </View>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={subText} />
                </TouchableOpacity>
              ))
            )}
            <View style={{ height: 24 }} />
          </>
        )}

        {activeTab === 2 && (
          <>
            <Text style={[styles.sectionTitle, { color: textColor, marginBottom: 16, paddingHorizontal: 16 }]}>Arkadaşlarım</Text>
            {allFriendsList.map((f) => {
              const base = getMessagesWithFriend(f.id);
              const extra = getExtraMessages(f.id);
              const all = [...base, ...extra];
              const last = all.length > 0 ? all[all.length - 1] : null;
              return (
                <TouchableOpacity
                  key={f.id}
                  style={[styles.joinedCard, { backgroundColor: cardBg }]}
                  onPress={() => navigation.navigate('FriendConversation', { friendId: f.id })}
                >
                  <AvatarIcon variant={f.avatarVariant} image={f.image} size={52} style={styles.friendAvatar} borderColor={colors.primary + '33'} />
                  <View style={styles.joinedBody}>
                    <Text style={[styles.joinedName, { color: textColor }]}>{f.name}</Text>
                    <Text style={[styles.friendLastMsg, { color: subText }]} numberOfLines={1}>
                      {last ? (last.fromMe ? 'Sen: ' + last.text : last.text) : 'Mesaj yok'}
                    </Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={subText} />
                </TouchableOpacity>
              );
            })}
            <View style={{ height: 24 }} />
          </>
        )}

        {activeTab === 3 && (
          <>
            <Text style={[styles.sectionTitle, { color: textColor, marginBottom: 16, paddingHorizontal: 16 }]}>İstek gönderilen</Text>
            {RECOMMENDED_POOL.filter((p) => connectionRequestSentIds.includes(p.id)).length === 0 ? (
              <View style={[styles.emptyCard, { backgroundColor: cardBg }]}>
                <MaterialIcons name="send" size={48} color={subText} />
                <Text style={[styles.emptyText, { color: subText }]}>Henüz bağlantı isteği göndermediniz.</Text>
                <Text style={[styles.emptyHint, { color: subText }]}>Sizin için önerilen annelerden Bağlantı Kur ile istek gönderebilirsiniz.</Text>
              </View>
            ) : (
              RECOMMENDED_POOL.filter((p) => connectionRequestSentIds.includes(p.id)).map((p) => (
                <View key={p.id} style={[styles.profileCard, { backgroundColor: cardBg }]}>
                  <View style={styles.profileHeader}>
                    <View style={styles.profileRow}>
                      <AvatarIcon variant={p.avatarVariant} image={p.image} size={56} style={styles.profileAvatar} borderColor={colors.primary + '33'} />
                      <View>
                        <Text style={[styles.profileName, { color: textColor }]}>{p.name}</Text>
                        <Text style={[styles.profileRole, { color: subText }]}>{p.role}</Text>
                      </View>
                    </View>
                    <View style={[styles.matchBadge, styles.requestSentBadge]}>
                      <Text style={styles.requestSentText}>İstek gönderildi</Text>
                    </View>
                  </View>
                  <View style={[styles.childBox, { backgroundColor: colors.primary + '15' }]}>
                    <MaterialIcons name="child-care" size={22} color={colors.primary} />
                    <View>
                      <Text style={[styles.childName, { color: textColor }]}>{p.child}</Text>
                      <Text style={[styles.childTrait, { color: subText }]}>Özellik: {p.trait}</Text>
                    </View>
                  </View>
                </View>
              ))
            )}
            <View style={{ height: 24 }} />
          </>
        )}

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
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary + '1A',
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 20, fontWeight: '700' },
  headerActions: { flexDirection: 'row', gap: 12 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#e53935',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  notifBadgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, gap: 24, borderBottomWidth: 1 },
  tab: { paddingBottom: 5, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: colors.primary },
  tabText: { fontSize: 14, fontWeight: '500' },
  tabTextActive: { fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  yenileBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: colors.primary + '20', borderRadius: 10 },
  yenileBtnText: { fontSize: 14, fontWeight: '700', color: colors.primary },
  seeAll: { fontSize: 12, fontWeight: '700', color: colors.primary },
  groupsScroll: { paddingHorizontal: 16, gap: 16, paddingVertical: 8 },
  groupItem: { width: 110, alignItems: 'center' },
  groupCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary + '33',
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  groupCircleSelected: { borderColor: colors.primary + '4D' },
  groupCircleLogo: { borderRadius: 16 },
  groupName: { fontSize: 11, fontWeight: '600', textAlign: 'center' },
  katildiWrap: { marginTop: 4 },
  katildiText: { fontSize: 11, fontWeight: '700', color: colors.success },
  goruntuleWrap: { marginTop: 6 },
  goruntuleText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  emptyCard: {
    marginHorizontal: 16,
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  emptyText: { fontSize: 16, fontWeight: '600', marginTop: 12 },
  emptyHint: { fontSize: 13, marginTop: 6 },
  joinedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  joinedIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary + '33',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  joinedIconLogo: { borderRadius: 12 },
  joinedBody: { flex: 1 },
  joinedName: { fontSize: 16, fontWeight: '700' },
  katildiBadgeSmall: { marginTop: 4 },
  katildiBadgeText: { fontSize: 12, fontWeight: '700', color: colors.success },
  profileCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  profileHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  profileRow: { flexDirection: 'row', gap: 12 },
  profileAvatar: { marginRight: 0 },
  profileName: { fontSize: 16, fontWeight: '700' },
  profileRole: { fontSize: 12, marginTop: 2 },
  matchBadge: { backgroundColor: colors.primary + '1A', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 9999 },
  matchText: { fontSize: 10, fontWeight: '700', color: colors.primary },
  requestSentBadge: { backgroundColor: colors.success + '30' },
  requestSentText: { fontSize: 10, fontWeight: '700', color: colors.success },
  childBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  childName: { fontSize: 12, fontWeight: '600' },
  childTrait: { fontSize: 11, marginTop: 2 },
  profileActions: { flexDirection: 'row', gap: 8 },
  connectBtn: { flex: 1, backgroundColor: colors.primary, paddingVertical: 10, borderRadius: 9999, alignItems: 'center' },
  connectBtnDisabled: { backgroundColor: colors.primary + '60', opacity: 0.9 },
  connectBtnDone: { flex: 1, borderWidth: 1, paddingVertical: 10, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  connectBtnDoneText: { fontSize: 13, fontWeight: '700' },
  connectBtnText: { color: colors.white, fontSize: 13, fontWeight: '700' },
  messageBtn: { flex: 1, borderWidth: 1, borderColor: colors.primary, paddingVertical: 10, borderRadius: 9999, alignItems: 'center' },
  messageBtnDisabled: { borderColor: colors.slate[300], opacity: 0.8 },
  messageBtnText: { fontSize: 13, fontWeight: '700' },
  friendAvatar: { marginRight: 14 },
  friendLastMsg: { fontSize: 13, marginTop: 2 },
});
