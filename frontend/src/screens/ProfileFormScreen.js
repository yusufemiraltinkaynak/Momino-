import React, { useState } from 'react';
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
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function ProfileFormScreen({ onComplete }) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];

  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [mahalle, setMahalle] = useState('');
  const [company, setCompany] = useState('');
  const [companyCommunityCode, setCompanyCommunityCode] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [childGender, setChildGender] = useState('');

  const handleSave = () => {
    const pName = parentName.trim();
    const e = email.trim();
    const ph = phone.trim();
    const cName = childName.trim();
    const cAge = childAge.trim();
    const cGender = childGender.trim() || 'Belirtilmedi';

    if (!pName) {
      Alert.alert('Eksik bilgi', 'Anne ad soyad alanı zorunludur.');
      return;
    }
    if (!e) {
      Alert.alert('Eksik bilgi', 'E-posta alanı zorunludur.');
      return;
    }
    if (!cName) {
      Alert.alert('Eksik bilgi', 'Çocuk ad soyad alanı zorunludur.');
      return;
    }
    if (!cAge) {
      Alert.alert('Eksik bilgi', 'Çocuk yaş alanı zorunludur.');
      return;
    }

    const ageNum = parseInt(cAge, 10);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 18) {
      Alert.alert('Geçersiz yaş', 'Çocuk yaşı 1–18 arasında olmalıdır.');
      return;
    }

    onComplete?.({
      parentName: pName,
      email: e,
      phone: ph,
      city: city.trim() || undefined,
      mahalle: mahalle.trim() || undefined,
      company: company.trim() || undefined,
      companyCommunityCode: companyCommunityCode.trim() || undefined,
      childName: cName,
      childAge: ageNum,
      childGender: cGender,
    });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 24 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: textColor }]}>Profil Oluştur</Text>
        <Text style={[styles.subtitle, { color: colors.slate[500] }]}>
          Anne ve çocuk bilgilerinizi girin
        </Text>

        <View style={[styles.section, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Anne / Veli Bilgileri</Text>

          <Text style={[styles.label, { color: colors.slate[600] }]}>Ad Soyad *</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. Ayşe Yılmaz"
            placeholderTextColor={colors.slate[400]}
            value={parentName}
            onChangeText={setParentName}
            autoCapitalize="words"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>E-posta *</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="ornek@email.com"
            placeholderTextColor={colors.slate[400]}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Telefon</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="05XX XXX XX XX"
            placeholderTextColor={colors.slate[400]}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Şehir</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. İstanbul"
            placeholderTextColor={colors.slate[400]}
            value={city}
            onChangeText={setCity}
            autoCapitalize="words"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Mahalle</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. Kadıköy"
            placeholderTextColor={colors.slate[400]}
            value={mahalle}
            onChangeText={setMahalle}
            autoCapitalize="words"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Şirket</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. Garanti BBVA"
            placeholderTextColor={colors.slate[400]}
            value={company}
            onChangeText={setCompany}
            autoCapitalize="words"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Şirket topluluk kodu</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. GARANTI24"
            placeholderTextColor={colors.slate[400]}
            value={companyCommunityCode}
            onChangeText={setCompanyCommunityCode}
            autoCapitalize="characters"
          />
        </View>

        <View style={[styles.section, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Çocuk Bilgileri</Text>

          <Text style={[styles.label, { color: colors.slate[600] }]}>Çocuk Ad Soyad *</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. Osman Yılmaz"
            placeholderTextColor={colors.slate[400]}
            value={childName}
            onChangeText={setChildName}
            autoCapitalize="words"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Cinsiyet</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. Erkek / Kız"
            placeholderTextColor={colors.slate[400]}
            value={childGender}
            onChangeText={setChildGender}
            autoCapitalize="words"
          />

          <Text style={[styles.label, { color: colors.slate[600] }]}>Yaş *</Text>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: colors.slate[200] }]}
            placeholder="Örn. 4"
            placeholderTextColor={colors.slate[400]}
            value={childAge}
            onChangeText={setChildAge}
            keyboardType="number-pad"
            maxLength={2}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Kaydet ve Devam Et</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 14, marginBottom: 24 },
  section: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.slate[200],
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 14,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
