import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';

const CircularProgress = ({ value, color, size = 96 }) => {
  const r = 16;
  const circumference = 2 * Math.PI * r;
  const dash = (value / 100) * circumference;
  const strokeDasharray = `${dash} ${circumference}`;
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 36 36" style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx="18" cy="18" r={r} fill="none" stroke={colors.slate[200]} strokeWidth={3} />
        <Circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
        />
      </Svg>
      <View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={styles.percentText}>{value}%</Text>
      </View>
    </View>
  );
};

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const { profile } = useProfile();
  const childName = profile?.childName ?? 'Osman';
  const childAge = profile?.childAge ?? 4;
  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[500];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { backgroundColor: bg, paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.iconBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.slate[700]} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Parent Reports</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <MaterialIcons name="settings" size={24} color={colors.slate[700]} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.profileCard, { backgroundColor: cardBg }]}>
          <View>
            <View style={styles.avatarWrap}>
              <Image
                source={{
                  uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFxYq5FQi00rKlIL7lVsbdXAU-_x01RuzuYmyaNO28OV7R4Q94RdRCznsuyBIXlxU50brIgtcmCKQdjLM3hEtd4guVZrTziaHH4PTCz0zY3g-tZyotHf95aKHJxnhCHGnYRcoFb4AUTVz6CyRWNQPksKIF_gE6oT2PEmPQP7GXqokhKkkE9uTGXQliNCf9a5bdwcpegkTX1D4wMNDfnWnMtxDkL5szZFWSpssptdiM-YZV7u9vsIORr8ox00JjIlfFJegzUn0maAM',
                }}
                style={styles.avatar}
              />
              <View style={styles.ageBadge}>
                <Text style={styles.ageText}>{childAge}y</Text>
              </View>
            </View>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.childName, { color: textColor }]}>{childName}</Text>
            <Text style={[styles.childMeta, { color: subText }]}>{childAge}y • Curious & Creative</Text>
            <View style={styles.tags}>
              <View style={[styles.tag, { backgroundColor: isDark ? 'rgba(59,130,246,0.3)' : '#dbeafe' }]}>
                <Text style={[styles.tagText, { color: isDark ? '#93c5fd' : '#2563eb' }]}>Artist</Text>
              </View>
              <View style={[styles.tag, { backgroundColor: isDark ? 'rgba(245,158,11,0.3)' : '#fef3c7' }]}>
                <Text style={[styles.tagText, { color: isDark ? '#fcd34d' : '#d97706' }]}>Explorer</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.moodCard, { backgroundColor: isDark ? colors.slate[800] : '#fff7ed' }]}>
          <Text style={styles.moodLabel}>Daily Mood Analysis</Text>
          <View style={styles.moodRow}>
            <Text style={{ fontSize: 32 }}>😊</Text>
            <Text style={[styles.moodTitle, { color: textColor }]}>Today's Mood: Joyful</Text>
          </View>
          <Text style={[styles.moodDesc, { color: subText }]}>
            Osman has been exceptionally positive and engaged in all activities today. He showed great resilience during the morning blocks session.
          </Text>
        </View>

        <View style={[styles.insightCard, { backgroundColor: cardBg }]}>
          <View style={styles.insightIconWrap}>
            <MaterialIcons name="lightbulb" size={24} color={colors.primary} />
          </View>
          <View style={styles.insightText}>
            <Text style={[styles.insightTitle, { color: textColor }]}>AI Behavioral Insight</Text>
            <Text style={[styles.insightBody, { color: subText }]}>
              "Osman showed high emotional intelligence during the memory games today by encouraging his playmate when they missed a pair."
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: textColor }]}>Behavior Analytics</Text>
        <View style={styles.analyticsGrid}>
          {[
            { label: 'Creativity', value: 88, color: colors.primary },
            { label: 'Logic', value: 72, color: colors.blue[400] },
            { label: 'Focus', value: 65, color: colors.amber[400] },
            { label: 'Social', value: 91, color: colors.emerald[400] },
          ].map((item) => (
            <View key={item.label} style={[styles.analyticsCard, { backgroundColor: cardBg }]}>
              <CircularProgress value={item.value} color={item.color} size={96} />
              <Text style={[styles.analyticsLabel, { color: subText }]}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.strengthsCard, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Key Strengths & Interests</Text>
          {[
            { name: 'Creativity', value: 88, label: 'Very High', color: colors.primary },
            { name: 'Curiosity', value: 94, label: 'Exceptional', color: colors.amber[400] },
            { name: 'Empathy', value: 78, label: 'Above Average', color: colors.blue[500] },
          ].map((s) => (
            <View key={s.name} style={styles.barRow}>
              <View style={styles.barHeader}>
                <Text style={[styles.barLabel, { color: textColor }]}>{s.name}</Text>
                <Text style={[styles.barValue, { color: s.color }]}>{s.label}</Text>
              </View>
              <View style={[styles.barBg, { backgroundColor: isDark ? colors.slate[700] : colors.slate[100] }]}>
                <View style={[styles.barFill, { width: `${s.value}%`, backgroundColor: s.color }]} />
              </View>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: textColor }]}>Thinking Styles</Text>
        <View style={[styles.thinkingCard, { backgroundColor: isDark ? 'rgba(59,130,246,0.2)' : '#eff6ff' }]}>
          <View style={styles.thinkingIcon}>
            <MaterialIcons name="visibility" size={24} color={colors.white} />
          </View>
          <View style={styles.thinkingText}>
            <Text style={styles.thinkingTitle}>Visual Learner</Text>
            <Text style={styles.thinkingDesc}>Responds best to colorful diagrams and spatial puzzles.</Text>
          </View>
        </View>
        <View style={[styles.thinkingCard, { backgroundColor: isDark ? 'rgba(249,115,22,0.2)' : '#fff7ed' }]}>
          <View style={[styles.thinkingIcon, { backgroundColor: colors.orange[500] }]}>
            <MaterialIcons name="explore" size={24} color={colors.white} />
          </View>
          <View style={styles.thinkingText}>
            <Text style={styles.thinkingTitleOrange}>Exploratory Thinker</Text>
            <Text style={styles.thinkingDescOrange}>Prefers open-ended play over structured tasks.</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: textColor }]}>Observation Summary</Text>
        <View style={[styles.summaryCard, { backgroundColor: cardBg }]}>
          <Text style={[styles.summaryText, { color: subText }]}>
            Over the past 30 days, Osman has shown remarkable progress in his fine motor skills. His grip strength and precision during drawing and block-building activities have noticeably improved.
          </Text>
          <Text style={[styles.summaryText, { color: subText }]}>
            Socially, we've observed a beautiful evolution in how Osman interacts with his peers. He is increasingly attuned to social cues, often taking the lead in cooperative play.
          </Text>
          <Text style={[styles.summaryText, { color: subText }]}>
            Cognitively, his growth is equally impressive. Osman's ability to solve complex spatial puzzles and his expanding vocabulary reflect a curious mind.
          </Text>
          <TouchableOpacity style={styles.pdfButton}>
            <MaterialIcons name="picture-as-pdf" size={20} color={colors.primary} />
            <Text style={styles.pdfButtonText}>Download Full PDF Report</Text>
          </TouchableOpacity>
        </View>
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary + '1A',
  },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  iconBtn: { padding: 8 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 100 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.primary + '0D',
  },
  avatarWrap: { position: 'relative' },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: colors.primary + '33' },
  ageBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  ageText: { fontSize: 10, fontWeight: '700', color: colors.white },
  profileInfo: { flex: 1 },
  childName: { fontSize: 24, fontWeight: '800' },
  childMeta: { fontSize: 14, marginTop: 4 },
  tags: { flexDirection: 'row', gap: 8, marginTop: 8 },
  tag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999 },
  tagText: { fontSize: 12, fontWeight: '600' },
  moodCard: {
    padding: 24,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.primary + '1A',
  },
  moodLabel: { fontSize: 12, fontWeight: '700', color: colors.primary, letterSpacing: 1, marginBottom: 4 },
  moodRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  moodTitle: { fontSize: 20, fontWeight: '700' },
  moodDesc: { fontSize: 14, lineHeight: 22 },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.primary + '33',
  },
  insightIconWrap: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary + '33', alignItems: 'center', justifyContent: 'center' },
  insightTitle: { fontWeight: '700', marginBottom: 4 },
  insightBody: { fontSize: 14, fontStyle: 'italic', lineHeight: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, paddingHorizontal: 4 },
  analyticsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginBottom: 24 },
  analyticsCard: {
    width: '47%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.slate[100],
  },
  percentText: { fontSize: 18, fontWeight: '700' },
  analyticsLabel: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginTop: 8 },
  strengthsCard: { padding: 20, borderRadius: 12, marginBottom: 24, borderWidth: 1, borderColor: colors.slate[100] },
  barRow: { marginBottom: 16 },
  barHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  barLabel: { fontWeight: '600' },
  barValue: { fontWeight: '600' },
  barBg: { height: 12, borderRadius: 6, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 6 },
  thinkingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.blue[400] + '33',
  },
  thinkingIcon: { width: 40, height: 40, borderRadius: 8, backgroundColor: colors.blue[500], alignItems: 'center', justifyContent: 'center' },
  thinkingTitle: { fontWeight: '700', color: colors.slate[900], marginBottom: 4 },
  thinkingDesc: { fontSize: 12, color: colors.slate[600] },
  thinkingTitleOrange: { fontWeight: '700', color: colors.slate[900], marginBottom: 4 },
  thinkingDescOrange: { fontSize: 12, color: colors.slate[600] },
  summaryCard: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.slate[100],
  },
  summaryText: { fontSize: 14, lineHeight: 22, marginBottom: 12 },
  pdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.primary + '1A',
    borderRadius: 12,
  },
  pdfButtonText: { fontWeight: '700', color: colors.primary },
});
