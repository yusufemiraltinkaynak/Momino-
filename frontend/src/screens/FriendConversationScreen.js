import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getFriendById, getMessagesWithFriend } from '../data/friends';
import { useFriendsMessages } from '../context/FriendsMessagesContext';
import { useCommunityNotifications } from '../context/CommunityNotificationsContext';

function formatTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function FriendConversationScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { friendId } = route.params || {};
  const { acceptedFriends, markAsRead } = useCommunityNotifications();
  const friend = friendId
    ? (getFriendById(friendId) || acceptedFriends.find((a) => a.id === friendId)) || null
    : null;
  const { getExtraMessages, addMessage } = useFriendsMessages();
  const extra = friendId ? getExtraMessages(friendId) : [];
  const baseMessages = friendId ? getMessagesWithFriend(friendId) : [];
  const messages = useMemo(() => [...baseMessages, ...extra], [baseMessages, extra]);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (friendId) markAsRead(friendId);
  }, [friendId, markAsRead]);

  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  useEffect(() => {
    if (messages.length) scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed || !friendId) return;
    addMessage(friendId, { fromMe: true, text: trimmed, time: formatTime() });
    setInputText('');
  };

  if (!friend) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.error, { color: textColor }]}>Arkadaş bulunamadı.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>
            {friend.name}
          </Text>
          <Text style={[styles.headerSub, { color: subText }]} numberOfLines={1}>
            {friend.role} • {friend.child}
          </Text>
        </View>
        <View style={styles.backBtn} />
      </View>
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map((m) => (
          <View
            key={m.id}
            style={[
              styles.bubble,
              { backgroundColor: m.fromMe ? colors.primary + '33' : cardBg },
              m.fromMe ? styles.bubbleRight : styles.bubbleLeft,
            ]}
          >
            <Text style={[styles.bubbleText, { color: textColor }]}>{m.text}</Text>
            <Text style={[styles.bubbleTime, { color: subText }]}>{m.time}</Text>
          </View>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
      <View style={[styles.inputFooter, { borderTopColor: isDark ? colors.slate[700] : colors.slate[200], backgroundColor: cardBg }]}>
        <TextInput
          style={[styles.input, { backgroundColor: isDark ? colors.slate[700] : colors.slate[100], color: textColor }]}
          placeholder="Mesaj yazın..."
          placeholderTextColor={subText}
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!inputText.trim()}
        >
          <MaterialIcons name="send" size={22} color={colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  headerSub: { fontSize: 12, marginTop: 2 },
  error: { padding: 20, fontSize: 16 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  bubble: {
    maxWidth: '85%',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  bubbleLeft: { alignSelf: 'flex-start' },
  bubbleRight: { alignSelf: 'flex-end' },
  bubbleText: { fontSize: 15 },
  bubbleTime: { fontSize: 11, marginTop: 4 },
  inputFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { opacity: 0.5 },
});
