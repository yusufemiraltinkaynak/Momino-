import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getRecById } from '../data/recommendations';
import { useRecs } from '../context/RecsContext';

const WEEKDAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
const MONTHS_TR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

const TIME_SLOTS = [];
for (let h = 8; h <= 16; h++) {
  TIME_SLOTS.push(`${String(h).padStart(2, '0')}:00`);
  if (h < 16) TIME_SLOTS.push(`${String(h).padStart(2, '0')}:30`);
}

/** Demo: bazı saatler her zaman dolu görünsün (her saat müsait olmasın) */
const DEMO_UNAVAILABLE = ['08:30', '09:30', '11:00', '13:30', '14:30', '15:30'];

function toDateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getCalendarGrid(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  let startDay = first.getDay() - 1;
  if (startDay < 0) startDay += 7;
  const daysInMonth = last.getDate();
  const grid = [];
  let row = [];
  for (let i = 0; i < startDay; i++) {
    const prevMonth = new Date(year, month, -startDay + i + 1);
    row.push({ day: prevMonth.getDate(), dateKey: toDateKey(prevMonth), currentMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    row.push({ day: d, dateKey, currentMonth: true });
    if (row.length === 7) {
      grid.push(row);
      row = [];
    }
  }
  if (row.length > 0) {
    let nextD = 1;
    while (row.length < 7) {
      const next = new Date(year, month + 1, nextD);
      row.push({ day: next.getDate(), dateKey: toDateKey(next), currentMonth: false });
      nextD++;
    }
    grid.push(row);
  }
  return grid;
}

export default function RecBookingScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { recId } = route.params || {};
  const rec = recId ? getRecById(recId) : null;
  const { addAppointment, addInstitution, appointments } = useRecs();
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const today = useMemo(() => new Date(), []);
  const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];

  const calendarGrid = useMemo(
    () => getCalendarGrid(viewMonth.getFullYear(), viewMonth.getMonth()),
    [viewMonth]
  );

  const takenTimesForDate = useMemo(() => {
    if (!selectedDate || !recId) return new Set();
    const taken = appointments
      .filter((a) => a.recId === recId && a.date === selectedDate)
      .map((a) => a.time);
    return new Set([...taken, ...DEMO_UNAVAILABLE]);
  }, [appointments, recId, selectedDate]);

  const isSlotAvailable = (time) => !takenTimesForDate.has(time);

  const handleConfirm = () => {
    if (!rec || !selectedDate || !selectedTime || !isSlotAvailable(selectedTime)) return;
    addAppointment(rec.id, rec.title, selectedDate, selectedTime);
    addInstitution(rec);
    Alert.alert('Randevu alındı', `${selectedDate} ${selectedTime} tarihine randevunuz kaydedildi.`, [
      { text: 'Tamam', onPress: () => navigation.goBack() },
    ]);
  };

  const prevMonth = () => setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  const nextMonth = () => setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));

  if (!rec) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.error, { color: textColor }]}>Öneri bulunamadı.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.primary + '1A', paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => (step === 1 ? navigation.goBack() : setStep(1))} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>{step === 1 ? 'Gün seçin' : 'Saat seçin'}</Text>
        <View style={styles.backBtn} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.recTitle, { color: subText }]}>{rec.title}</Text>

        {step === 1 && (
          <>
            <View style={[styles.calendarWrap, { backgroundColor: cardBg }]}>
              <View style={styles.calendarHeader}>
                <TouchableOpacity onPress={prevMonth} style={styles.monthArrow}>
                  <MaterialIcons name="chevron-left" size={28} color={textColor} />
                </TouchableOpacity>
                <Text style={[styles.monthTitle, { color: textColor }]}>
                  {MONTHS_TR[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                </Text>
                <TouchableOpacity onPress={nextMonth} style={styles.monthArrow}>
                  <MaterialIcons name="chevron-right" size={28} color={textColor} />
                </TouchableOpacity>
              </View>
              <View style={styles.weekdayRow}>
                {WEEKDAYS.map((w) => (
                  <Text key={w} style={[styles.weekdayCell, { color: subText }]}>{w}</Text>
                ))}
              </View>
              {calendarGrid.map((row, ri) => (
                <View key={ri} style={styles.dayRow}>
                  {row.map((cell) => {
                    const isSelected = selectedDate === cell.dateKey;
                    const isToday =
                      cell.currentMonth &&
                      today.getDate() === cell.day &&
                      today.getMonth() === viewMonth.getMonth() &&
                      today.getFullYear() === viewMonth.getFullYear();
                    return (
                      <TouchableOpacity
                        key={cell.dateKey + cell.day}
                        style={[
                          styles.dayCell,
                          !cell.currentMonth && styles.dayCellOther,
                          isSelected && styles.dayCellSelected,
                          isToday && !isSelected && styles.dayCellToday,
                        ]}
                        onPress={() => setSelectedDate(cell.dateKey)}
                      >
                        <Text
                          style={[
                            styles.dayCellText,
                            { color: !cell.currentMonth ? subText : textColor },
                            isSelected && styles.dayCellTextSelected,
                          ]}
                        >
                          {cell.day}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
            <Text style={[styles.hint, { color: subText }]}>Randevular 30 dakikadır. 08:00–17:00 arası.</Text>
            <TouchableOpacity
              style={[styles.nextBtn, !selectedDate && styles.nextBtnDisabled]}
              onPress={() => selectedDate && setStep(2)}
              disabled={!selectedDate}
            >
              <Text style={styles.nextBtnText}>Saat seçimine geç</Text>
            </TouchableOpacity>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={[styles.selectedDateLabel, { color: textColor }]}>{selectedDate}</Text>
            <View style={styles.timeGrid}>
              {TIME_SLOTS.map((t) => {
                const available = isSlotAvailable(t);
                const isSelected = selectedTime === t;
                return (
                  <TouchableOpacity
                    key={t}
                    style={[
                      styles.timeSlot,
                      { backgroundColor: cardBg },
                      !available && styles.timeSlotUnavailable,
                      isSelected && available && styles.timeSlotSelected,
                    ]}
                    onPress={() => available && setSelectedTime(t)}
                    disabled={!available}
                  >
                    <Text
                      style={[
                        styles.timeSlotText,
                        { color: !available ? subText : textColor },
                        isSelected && available && styles.timeSlotTextSelected,
                      ]}
                    >
                      {t}
                    </Text>
                    {!available && <Text style={[styles.doluLabel, { color: subText }]}>Dolu</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>
            <TouchableOpacity
              style={[styles.nextBtn, (!selectedTime || !isSlotAvailable(selectedTime)) && styles.nextBtnDisabled]}
              onPress={handleConfirm}
              disabled={!selectedTime || !isSlotAvailable(selectedTime)}
            >
              <Text style={styles.nextBtnText}>Randevuyu onayla</Text>
            </TouchableOpacity>
          </>
        )}
        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  error: { padding: 20, fontSize: 16 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  recTitle: { fontSize: 14, marginBottom: 16 },
  calendarWrap: { borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.primary + '20' },
  calendarHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  monthArrow: { padding: 8 },
  monthTitle: { fontSize: 18, fontWeight: '700' },
  weekdayRow: { flexDirection: 'row', marginBottom: 8 },
  weekdayCell: { flex: 1, textAlign: 'center', fontSize: 13, fontWeight: '600' },
  dayRow: { flexDirection: 'row' },
  dayCell: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 40,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    margin: 2,
  },
  dayCellOther: { opacity: 0.4 },
  dayCellToday: { borderWidth: 1, borderColor: colors.primary },
  dayCellSelected: { backgroundColor: '#1a237e' },
  dayCellText: { fontSize: 15, fontWeight: '600' },
  dayCellTextSelected: { color: '#fff' },
  hint: { fontSize: 13, marginBottom: 16 },
  nextBtn: { marginTop: 16, paddingVertical: 14, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center' },
  nextBtnDisabled: { opacity: 0.5 },
  nextBtnText: { color: colors.white, fontSize: 16, fontWeight: '700' },
  selectedDateLabel: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  timeSlot: {
    width: '30%',
    minWidth: 90,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary + '20',
    alignItems: 'center',
  },
  timeSlotUnavailable: { opacity: 0.5 },
  timeSlotSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  timeSlotText: { fontSize: 15, fontWeight: '600' },
  timeSlotTextSelected: { color: colors.white },
  doluLabel: { fontSize: 11, marginTop: 2 },
});
