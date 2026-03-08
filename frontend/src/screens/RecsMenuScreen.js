import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function RecsMenuScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Öneriler</Text>
        <View style={styles.backBtn} />
      </View>
      <View style={styles.menu}>
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardBg }]}
          onPress={() => navigation.navigate('MyInstitutions')}
        >
          <MaterialIcons name="business" size={28} color={colors.primary} />
          <Text style={[styles.menuItemText, { color: textColor }]}>Üyesi olduğum kurumlar</Text>
          <MaterialIcons name="chevron-right" size={24} color={colors.slate[400]} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardBg }]}
          onPress={() => navigation.navigate('MyAppointments')}
        >
          <MaterialIcons name="event" size={28} color={colors.primary} />
          <Text style={[styles.menuItemText, { color: textColor }]}>Randevularım</Text>
          <MaterialIcons name="chevron-right" size={24} color={colors.slate[400]} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  menu: { padding: 16 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.primary + '20',
  },
  menuItemText: { flex: 1, fontSize: 16, fontWeight: '700', marginLeft: 14 },
});
