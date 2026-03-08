import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useJoinedCommunities } from '../context/JoinedCommunitiesContext';
import { useProfile } from '../context/ProfileContext';
import { getCommunityById } from '../data/communities';
import { getMembersByCommunityId } from '../data/communityMembers';

const MOCK_CHAT = [
  { id: '1', user: 'Ayşe K.', text: 'Merhaba herkese, bu hafta buluşalım mı?', time: '10:32' },
  { id: '2', user: 'Fatma D.', text: 'Olur, cumartesi uygun.', time: '10:45' },
  { id: '3', user: 'Zeynep M.', text: 'Ben de katılıyorum 👍', time: '11:02' },
];

const MOCK_DUYURULAR = [
  { id: '1', title: 'Topluluk kuralları', body: 'Saygılı ve destekleyici bir dil kullanıyoruz.', date: '1 Mar' },
  { id: '2', title: 'Haftalık buluşma', body: 'Her cumartesi 14:00\'te park buluşması.', date: '5 Mar' },
];

export default function CommunityDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { communityId } = route.params || {};
  const community = communityId ? getCommunityById(communityId) : null;
  const { isJoined, joinCommunity } = useJoinedCommunities();
  const { profile } = useProfile();
  const [code, setCode] = useState('');
  const joined = community ? isJoined(community.id) : false;
  const needsCode = community?.isCompany && !joined;

  const isDark = useColorScheme() === 'dark';
  const headerPaddingTop = { paddingTop: insets.top + 12 };
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  const handleSubmitCode = () => {
    const ok = joinCommunity(community.id, code);
    if (ok) setCode('');
    else Alert.alert('Hata', 'Geçersiz kod. Şirket kodunu kontrol edin.');
  };

  if (!community) {
    return (
      <View style={[styles.container, { backgroundColor: bg, paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.error, { color: textColor }]}>Topluluk bulunamadı.</Text>
      </View>
    );
  }

  if (needsCode) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <View style={[styles.header, { borderBottomColor: colors.primary + '1A' }, headerPaddingTop]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>{community.name}</Text>
          <View style={styles.backBtn} />
        </View>
        <View style={styles.codeWrap}>
          <Text style={[styles.codeTitle, { color: textColor }]}>Şirket topluluğu</Text>
          <Text style={[styles.codeDesc, { color: subText }]}>Bu topluluğa katılmak için şirket kodunu girin.</Text>
          <TextInput
            style={[styles.codeInput, { backgroundColor: cardBg, color: textColor, borderColor: colors.primary + '33' }]}
            placeholder="Kodu girin"
            placeholderTextColor={subText}
            value={code}
            onChangeText={setCode}
            autoCapitalize="characters"
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.codeSubmitBtn} onPress={handleSubmitCode}>
            <Text style={styles.codeSubmitText}>Katıl</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const [activeSection, setActiveSection] = useState(0);
  const [messageText, setMessageText] = useState('');
  const canJoinWithoutCode = !community.isCompany && !joined;
  const members = community ? getMembersByCommunityId(community.id) : [];

  const ChatContent = (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {MOCK_CHAT.map((m) => (
          <View key={m.id} style={[styles.chatBubble, { backgroundColor: cardBg }]}>
            <Text style={[styles.chatUser, { color: colors.primary }]}>{m.user}</Text>
            <Text style={[styles.chatText, { color: textColor }]}>{m.text}</Text>
            <Text style={[styles.chatTime, { color: subText }]}>{m.time}</Text>
          </View>
        ))}
        {!joined && (
          <View style={[styles.joinPromptWrap, { backgroundColor: colors.primary + '18' }]}>
            <MaterialIcons name="info-outline" size={20} color={colors.primary} />
            <Text style={[styles.joinPromptText, { color: textColor }]}>Mesaj yazmak için topluluğa katılın.</Text>
          </View>
        )}
        <View style={{ height: 20 }} />
      </ScrollView>
      {joined && (
        <View style={[styles.chatInputFooter, { backgroundColor: cardBg, borderTopColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
          <TextInput
            style={[styles.chatInput, { backgroundColor: isDark ? colors.slate[700] : colors.slate[100], color: textColor }]}
            placeholder="Mesaj yazın..."
            placeholderTextColor={subText}
            value={messageText}
            onChangeText={setMessageText}
          />
          <TouchableOpacity style={styles.chatSendBtn}>
            <MaterialIcons name="send" size={22} color={colors.white} />
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A' }, headerPaddingTop]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>{community.name}</Text>
        <View style={styles.backBtn} />
      </View>

      {canJoinWithoutCode && (
        <TouchableOpacity
          style={styles.joinBanner}
          onPress={() => joinCommunity(community.id)}
        >
          <MaterialIcons name="group-add" size={22} color={colors.white} />
          <Text style={styles.joinBannerText}>Topluluğa katıl</Text>
        </TouchableOpacity>
      )}

      <View style={[styles.tabs, { borderBottomColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
        <TouchableOpacity
          style={[styles.tab, activeSection === 0 && styles.tabActive]}
          onPress={() => setActiveSection(0)}
        >
          <MaterialIcons name="chat" size={20} color={activeSection === 0 ? colors.primary : subText} />
          <Text style={[styles.tabLabel, { color: activeSection === 0 ? colors.primary : subText }]}>Genel Sohbet</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeSection === 1 && styles.tabActive]}
          onPress={() => setActiveSection(1)}
        >
          <MaterialIcons name="campaign" size={20} color={activeSection === 1 ? colors.primary : subText} />
          <Text style={[styles.tabLabel, { color: activeSection === 1 ? colors.primary : subText }]}>Duyurular</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeSection === 2 && styles.tabActive]}
          onPress={() => setActiveSection(2)}
        >
          <MaterialIcons name="people" size={20} color={activeSection === 2 ? colors.primary : subText} />
          <Text style={[styles.tabLabel, { color: activeSection === 2 ? colors.primary : subText }]}>Üyeler</Text>
        </TouchableOpacity>
      </View>

      {activeSection === 0 && ChatContent}

      {activeSection === 1 && (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          {MOCK_DUYURULAR.map((d) => (
            <View key={d.id} style={[styles.duyuruCard, { backgroundColor: cardBg }]}>
              <Text style={[styles.duyuruTitle, { color: textColor }]}>{d.title}</Text>
              <Text style={[styles.duyuruBody, { color: subText }]}>{d.body}</Text>
              <Text style={[styles.duyuruDate, { color: subText }]}>{d.date}</Text>
            </View>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}

      {activeSection === 2 && (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          {members.length === 0 ? (
            <View style={[styles.emptyPosts, { backgroundColor: cardBg }]}>
              <MaterialIcons name="people" size={48} color={subText} />
              <Text style={[styles.emptyPostsText, { color: subText }]}>Henüz üye listesi yok.</Text>
            </View>
          ) : (
            members.map((m) => (
              <View key={m.id} style={[styles.memberCard, { backgroundColor: cardBg }]}>
                <View style={[styles.memberAvatar, { backgroundColor: colors.primary + '22' }]}>
                  <MaterialIcons name="person" size={28} color={colors.primary} />
                </View>
                <View style={styles.memberBody}>
                  <Text style={[styles.memberName, { color: textColor }]}>{m.name}</Text>
                  {m.role ? <Text style={[styles.memberRole, { color: subText }]}>{m.role}</Text> : null}
                </View>
              </View>
            ))
          )}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}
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
  error: { padding: 20, fontSize: 16 },
  codeWrap: { padding: 24 },
  codeTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  codeDesc: { fontSize: 14, marginBottom: 20 },
  codeInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  codeSubmitBtn: { backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  codeSubmitText: { color: colors.white, fontSize: 16, fontWeight: '700' },
  joinBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
  },
  joinBannerText: { color: colors.white, fontSize: 15, fontWeight: '700' },
  tabs: { flexDirection: 'row', borderBottomWidth: 1 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: colors.primary },
  tabLabel: { fontSize: 14, fontWeight: '600' },
  flex: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  chatBubble: { padding: 14, borderRadius: 12, marginBottom: 12 },
  chatUser: { fontSize: 13, fontWeight: '700', marginBottom: 4 },
  chatText: { fontSize: 15 },
  chatTime: { fontSize: 11, marginTop: 4 },
  joinPromptWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14, borderRadius: 12, marginTop: 8 },
  joinPromptText: { fontSize: 14 },
  chatInputFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  chatInput: { flex: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15 },
  chatSendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  duyuruCard: { padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.primary + '1A' },
  duyuruTitle: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  duyuruBody: { fontSize: 14, lineHeight: 22 },
  duyuruDate: { fontSize: 12, marginTop: 8 },
  createPostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  createPostBtnText: { fontSize: 15, fontWeight: '600' },
  emptyPosts: { padding: 32, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  emptyPostsText: { fontSize: 14, textAlign: 'center', marginTop: 12 },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  memberBody: { flex: 1 },
  memberName: { fontSize: 16, fontWeight: '700' },
  memberRole: { fontSize: 13, marginTop: 2 },
});
