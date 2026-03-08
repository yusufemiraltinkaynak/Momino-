import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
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

export default function SendSingleMessageScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { profile, onMessageSent } = route.params || {};
  const [message, setMessage] = useState('');
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    if (typeof onMessageSent === 'function') onMessageSent();
    Alert.alert('Gönderildi', 'Mesaj gönderildi.', [
      { text: 'Tamam', onPress: () => navigation.goBack() },
    ]);
  };

  if (!profile) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.error, { color: textColor }]}>Profil bulunamadı.</Text>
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
        <Text style={[styles.headerTitle, { color: textColor }]} numberOfLines={1}>
          {profile.name} ile mesaj
        </Text>
        <View style={styles.backBtn} />
      </View>
      <View style={styles.body}>
        <Text style={[styles.hint, { color: subText }]}>
          Bu kişiye tek bir mesaj gönderebilirsiniz. Mesaj gönderildikten sonra yanıt Arkadaşlarım sekmesinde görünecektir.
        </Text>
        <TextInput
          style={[styles.input, { backgroundColor: cardBg, color: textColor, borderColor: colors.primary + '33' }]}
          placeholder="Mesajınızı yazın..."
          placeholderTextColor={subText}
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        <TouchableOpacity
          style={[styles.sendBtn, (!message.trim() && styles.sendBtnDisabled)]}
          onPress={handleSend}
          disabled={!message.trim()}
        >
          <MaterialIcons name="send" size={22} color={colors.white} />
          <Text style={styles.sendBtnText}>Gönder</Text>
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
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  error: { padding: 20, fontSize: 16 },
  body: { padding: 16 },
  hint: { fontSize: 13, marginBottom: 16, lineHeight: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    minHeight: 120,
    marginBottom: 16,
  },
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
  },
  sendBtnDisabled: { opacity: 0.5 },
  sendBtnText: { color: colors.white, fontSize: 16, fontWeight: '700' },
});
