import React, { useState, useEffect, useCallback, useRef } from 'react';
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
  ActivityIndicator,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';
import { geminiService } from '../services/geminiService';

const QUICK_ACTIONS = [
  { id: '1', label: 'Son raporu açıkla', icon: 'description' },
  { id: '2', label: 'Aktivite öner', icon: 'lightbulb' },
  { id: '3', label: 'Dikkat gelişimi önerileri', icon: 'psychology' },
  { id: '4', label: 'Öğrenme stilini açıkla', icon: 'school' },
];

export default function AssistantScreen() {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const { profile } = useProfile();
  const childName = profile?.childName ?? 'Osman';
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '0',
      from: 'ai',
      text: `Merhaba! Ben Ozi 🌟 ${childName} ile ilgili gelişim analizleri, oyun yorumları veya aktivite önerileri hakkında sorularınızı yanıtlayabilirim. Ne öğrenmek istersiniz?`,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[500];
  const inputBg = isDark ? colors.slate[700] : colors.slate[50];

  useEffect(() => {
    try {
      geminiService.startConversation();
    } catch (e) {
      // silent
    }
  }, []);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleSend = useCallback(async (text) => {
    const t = (text || input).trim();
    if (!t) return;
    setInput('');

    const userMsg = { id: Date.now().toString(), from: 'user', text: t };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    scrollToBottom();

    try {
      const reply = await geminiService.sendMessage(t);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), from: 'ai', text: reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          from: 'ai',
          text: 'Şu an yanıt veremiyorum, lütfen biraz sonra tekrar deneyin. 🙏',
        },
      ]);
    } finally {
      setIsTyping(false);
      scrollToBottom();
    }
  }, [input]);

  const handleQuickAction = (label) => handleSend(label);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header – Ozi fotoğrafı + isim ortalanmış */}
      <View style={[styles.header, { backgroundColor: cardBg, paddingTop: insets.top + 12 }]}>
        <View style={styles.headerCenter}>
          <View style={[styles.avatarCircle, { borderColor: colors.primary + '40' }]}>
            <Image
              source={require('../../assets/images/ozi.jpeg')}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </View>
          <Text style={[styles.headerTitle, { color: textColor }]}>Ozi</Text>
        </View>
        <MaterialIcons name="more-vert" size={24} color={subText} style={styles.menuIcon} />
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={scrollToBottom}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubble,
              msg.from === 'user' ? styles.bubbleUser : styles.bubbleAi,
              {
                backgroundColor:
                  msg.from === 'user' ? colors.primary : cardBg,
              },
            ]}
          >
            {msg.from === 'ai' && (
              <Text style={[styles.aiName, { color: colors.primary }]}>Ozi</Text>
            )}
            <Text
              style={[
                styles.bubbleText,
                { color: msg.from === 'user' ? colors.white : textColor },
              ]}
            >
              {msg.text}
            </Text>
          </View>
        ))}
        {isTyping && (
          <View style={[styles.bubble, styles.bubbleAi, { backgroundColor: cardBg }]}>
            <Text style={[styles.aiName, { color: colors.primary }]}>Ozi</Text>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}
      </ScrollView>

      {/* Quick Actions – input'un hemen üstünde */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.quickBar, { backgroundColor: cardBg }]}
        contentContainerStyle={styles.quickBarContent}
      >
        {QUICK_ACTIONS.map((a) => (
          <TouchableOpacity
            key={a.id}
            style={[styles.quickBtn, { backgroundColor: colors.primary + '15' }]}
            onPress={() => handleQuickAction(a.label)}
            activeOpacity={0.7}
          >
            <MaterialIcons name={a.icon} size={16} color={colors.primary} />
            <Text style={[styles.quickBtnText, { color: colors.primary }]}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Input */}
      <View
        style={[
          styles.inputBar,
          { backgroundColor: cardBg, paddingBottom: insets.bottom + 8 },
        ]}
      >
        <TextInput
          style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
          value={input}
          onChangeText={setInput}
          placeholder="Ozi'ye bir şey sorun..."
          placeholderTextColor={subText}
          multiline
          onSubmitEditing={() => handleSend()}
          returnKeyType="send"
        />
        <TouchableOpacity
          style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.primary : colors.primary + '50' }]}
          onPress={() => handleSend()}
          activeOpacity={0.8}
          disabled={!input.trim()}
        >
          <MaterialIcons name="send" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary + '20',
  },
  headerCenter: {
    alignItems: 'center',
    gap: 6,
  },
  menuIcon: {
    position: 'absolute',
    right: 16,
    top: '50%',
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  headerTitle: { fontSize: 17, fontWeight: '700' },

  messages: { flex: 1 },
  messagesContent: { padding: 16, gap: 12 },

  bubble: {
    maxWidth: '80%',
    padding: 14,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  bubbleUser: { alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubbleAi: { alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  aiName: { fontSize: 11, fontWeight: '700', marginBottom: 4 },
  bubbleText: { fontSize: 14, lineHeight: 21 },

  quickBar: {
    maxHeight: 56,
    borderTopWidth: 1,
    borderTopColor: colors.primary + '15',
  },
  quickBarContent: { paddingHorizontal: 12, paddingVertical: 8, gap: 8, flexDirection: 'row' },
  quickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  quickBtnText: { fontSize: 12, fontWeight: '600' },

  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: colors.primary + '20',
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
