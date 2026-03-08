import React, { useState, useRef, useEffect } from 'react';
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
import { useRecs } from '../context/RecsContext';

export default function InstitutionChatScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { recId, recTitle } = route.params || {};
  const { institutionMessages, addInstitutionMessage } = useRecs();
  const messages = (recId && institutionMessages[recId]) || [];
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  useEffect(() => {
    if (messages.length) scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

  const handleSend = () => {
    const t = inputText.trim();
    if (!t || !recId) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    addInstitutionMessage(recId, { fromMe: true, text: t, time });
    setInputText('');
  };

  if (!recId) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.error, { color: textColor }]}>Kurum bulunamadı.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: bg }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>{recTitle}</Text>
        <View style={styles.backBtn} />
      </View>
      <ScrollView ref={scrollRef} style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {messages.map((m) => (
          <View key={m.id} style={[styles.bubble, m.fromMe ? styles.bubbleRight : styles.bubbleLeft, { backgroundColor: m.fromMe ? colors.primary + '33' : cardBg }]}>
            <Text style={[styles.bubbleText, { color: textColor }]}>{m.text}</Text>
            <Text style={[styles.bubbleTime, { color: subText }]}>{m.time}</Text>
          </View>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
      <View style={[styles.inputRow, { borderTopColor: isDark ? colors.slate[700] : colors.slate[200], backgroundColor: cardBg }]}>
        <TextInput style={[styles.input, { backgroundColor: isDark ? colors.slate[700] : colors.slate[100], color: textColor }]} placeholder="Mesaj yazın..." placeholderTextColor={subText} value={inputText} onChangeText={setInputText} />
        <TouchableOpacity style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]} onPress={handleSend} disabled={!inputText.trim()}>
          <MaterialIcons name="send" size={22} color={colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 17, fontWeight: '700', textAlign: 'center' },
  error: { padding: 20, fontSize: 16 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  bubble: { maxWidth: '85%', padding: 14, borderRadius: 14, marginBottom: 10 },
  bubbleLeft: { alignSelf: 'flex-start' },
  bubbleRight: { alignSelf: 'flex-end' },
  bubbleText: { fontSize: 15 },
  bubbleTime: { fontSize: 11, marginTop: 4 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1 },
  input: { flex: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15 },
  sendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { opacity: 0.5 },
});
