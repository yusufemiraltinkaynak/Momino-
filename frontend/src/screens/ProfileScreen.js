import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Circle, Rect, Polyline, Line } from 'react-native-svg';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';
import { useRecs } from '../context/RecsContext';
import { PROFILE_ANALYSES } from '../data/profileAnalyses';

const MONTHLY_PROGRESS = [
  { month: 'Eyl', monthLabel: 'Eylül', value: 62 },
  { month: 'Eki', monthLabel: 'Ekim', value: 68 },
  { month: 'Kas', monthLabel: 'Kasım', value: 71 },
  { month: 'Ara', monthLabel: 'Aralık', value: 74 },
  { month: 'Oca', monthLabel: 'Ocak', value: 78 },
  { month: 'Şub', monthLabel: 'Şubat', value: 82 },
  { month: 'Mar', monthLabel: 'Mart', value: 85 },
];

/** Her ay için analiz skorlarına etki (popup’ta gösterilecek) */
const MONTHLY_EFFECTS = {
  Eyl: [{ name: 'Dikkat', effect: '+2%' }, { name: 'Hafıza', effect: '+1%' }, { name: 'Karar verme', effect: '+1%' }],
  Eki: [{ name: 'Dikkat', effect: '+3%' }, { name: 'İşlem hızı', effect: '+2%' }],
  Kas: [{ name: 'Hafıza', effect: '+2%' }, { name: 'Dürtü kontrolü', effect: '+1%' }],
  Ara: [{ name: 'Dikkat', effect: '+2%' }, { name: 'Seçici dikkat', effect: '+2%' }],
  Oca: [{ name: 'Çalışma belleği', effect: '+3%' }, { name: 'Karar verme', effect: '+1%' }],
  Şub: [{ name: 'Dikkat', effect: '+2%' }, { name: 'Bilişsel esneklik', effect: '+2%' }],
  Mar: [{ name: 'Dikkat', effect: '+3%' }, { name: 'Hafıza', effect: '+2%' }, { name: 'İşlem hızı', effect: '+1%' }],
};

const CHART_WIDTH = 280;
const CHART_HEIGHT = 120;
const LINE_COLOR = '#2563eb';
const POINT_COLOR = '#dc2626';
const GRID_COLOR = 'rgba(0,0,0,0.08)';
const TOUCH_SIZE = 28;
const Y_SCALE = [60, 70, 80, 90, 100];

function MonthlyProgressChart({ isDark, onPointPress }) {
  const subColor = isDark ? colors.slate[400] : colors.slate[600];
  const padding = { left: 32, right: 20, top: 14, bottom: 28 };
  const graphWidth = CHART_WIDTH - padding.left - padding.right;
  const graphHeight = CHART_HEIGHT - padding.top - padding.bottom;
  const n = MONTHLY_PROGRESS.length;
  const minY = Math.min(...Y_SCALE);
  const maxY = Math.max(...Y_SCALE);
  const stepX = graphWidth / (n - 1);

  const valueToY = (val) => padding.top + graphHeight - ((val - minY) / (maxY - minY)) * graphHeight;

  const points = MONTHLY_PROGRESS.map((item, i) => {
    const x = padding.left + i * stepX;
    const y = valueToY(item.value);
    return { ...item, x, y };
  });

  const linePath = points.map((p) => `${p.x},${p.y}`).join(' ');
  const gridLines = Y_SCALE.map((val) => ({ val, y: valueToY(val) }));

  return (
    <View style={styles.chartContainer}>
      <View style={[styles.lineChartWrap, { width: CHART_WIDTH, height: CHART_HEIGHT }]}>
        <Svg width={CHART_WIDTH} height={CHART_HEIGHT} style={StyleSheet.absoluteFill}>
          {gridLines.map((g) => (
            <Line
              key={g.val}
              x1={padding.left}
              y1={g.y}
              x2={CHART_WIDTH - padding.right}
              y2={g.y}
              stroke={isDark ? 'rgba(255,255,255,0.12)' : GRID_COLOR}
              strokeWidth={1}
            />
          ))}
          <Polyline
            points={linePath}
            fill="none"
            stroke={LINE_COLOR}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map((p) => (
            <Circle key={p.month} cx={p.x} cy={p.y} r={6} fill={POINT_COLOR} />
          ))}
        </Svg>
        <View style={[styles.chartYLabels, { width: padding.left, height: CHART_HEIGHT }]} pointerEvents="none">
          {gridLines.map((g) => (
            <Text
              key={g.val}
              style={[styles.chartYLabel, { color: subColor, top: g.y - 7 }]}
            >
              {g.val}
            </Text>
          ))}
        </View>
        {points.map((p) => (
          <TouchableOpacity
            key={`touch-${p.month}`}
            style={[
              styles.chartPointTouch,
              {
                left: p.x - TOUCH_SIZE / 2,
                top: p.y - TOUCH_SIZE / 2,
                width: TOUCH_SIZE,
                height: TOUCH_SIZE,
              },
            ]}
            onPress={() => onPointPress && onPointPress(p)}
            activeOpacity={1}
          />
        ))}
      </View>
      <View style={[styles.comboChartLabels, { width: CHART_WIDTH }]}>
        {MONTHLY_PROGRESS.map((m) => (
          <Text key={m.month} style={[styles.comboChartMonthLabel, { color: subColor }]}>{m.month}</Text>
        ))}
      </View>
    </View>
  );
}

const CircularProgress = ({ value, color, size = 72 }) => {
  const r = 14;
  const circumference = 2 * Math.PI * r;
  const dash = (value / 100) * circumference;
  const strokeDasharray = `${dash} ${circumference}`;
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 36 36" style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx="18" cy="18" r={r} fill="none" stroke={colors.slate[200]} strokeWidth={3} />
        <Circle cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth={3} strokeDasharray={strokeDasharray} strokeLinecap="round" />
      </Svg>
      <View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={styles.percentText}>{value}%</Text>
      </View>
    </View>
  );
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const { profile } = useProfile();
  const { myInstitutions } = useRecs();

  const parentName = profile?.parentName ?? 'Ayşe Yılmaz';
  const childName = profile?.childName ?? 'Osman';
  const childAge = profile?.childAge ?? 4;
  const childGender = profile?.childGender ?? 'Erkek';
  const city = profile?.city ?? 'İstanbul';
  const mahalle = profile?.mahalle ?? 'Kadıköy';
  const company = profile?.company ?? 'Garanti BBVA';
  const companyCode = profile?.companyCommunityCode ?? 'GARANTI24';

  const [tappedAnalysis, setTappedAnalysis] = useState(null);
  const [chartPointPopup, setChartPointPopup] = useState(null);
  const thisMonthScore = MONTHLY_PROGRESS.length ? MONTHLY_PROGRESS[MONTHLY_PROGRESS.length - 1].value : 85;

  const kreşler = useMemo(() => myInstitutions.filter((i) => i.category === 'Kreş'), [myInstitutions]);
  const kurslar = useMemo(() => myInstitutions.filter((i) => ['Sanat', 'Spor', 'Teknoloji / Bilim'].includes(i.category)), [myInstitutions]);
  const klinikler = useMemo(() => myInstitutions.filter((i) => ['Klinik', 'Psikolog', 'Pedagog'].includes(i.category)), [myInstitutions]);

  const bg = isDark ? colors.backgroundDark : colors.backgroundLight;
  const cardBg = isDark ? colors.slate[800] : colors.white;
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];
  const borderSub = isDark ? colors.slate[700] : colors.slate[100];
  const primary10 = colors.primary + '1A';
  const primary5 = colors.primary + '0D';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* Header - sticky style, border primary/10 */}
      <View style={[styles.header, { backgroundColor: bg, borderBottomColor: primary10, paddingTop: insets.top + 14 }]}>
        <View style={styles.headerSpacer} />
        <Text style={[styles.headerTitle, { color: textColor }]}>Profil</Text>
        <TouchableOpacity style={[styles.settingsBtn, { backgroundColor: primary10 }]} activeOpacity={0.8}>
          <MaterialIcons name="settings" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Mother's Profile Section - kart: avatar + isim, rol, konum */}
        <View style={styles.section}>
          <View style={[styles.motherCard, { backgroundColor: cardBg }]}>
            <View style={[styles.decorCircle, { backgroundColor: primary5 }]} />
            <View style={styles.motherRow}>
              <View style={styles.avatarWrap}>
                <View style={[styles.motherAvatar, { borderColor: primary10, overflow: 'hidden' }]}>
                  <Image
                    source={require('../../assets/images/avatar_merve.png')}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                </View>
                <TouchableOpacity style={styles.avatarEditBtn} activeOpacity={0.8}>
                  <MaterialIcons name="edit" size={14} color={colors.white} />
                </TouchableOpacity>
              </View>
              <View style={styles.motherInfo}>
                <Text style={[styles.motherName, { color: textColor }]}>{parentName}</Text>
                <Text style={[styles.motherRole, { color: subText }]}>{company}</Text>
                <View style={styles.locationRow}>
                  <MaterialIcons name="location-on" size={14} color={subText} />
                  <Text style={[styles.locationText, { color: subText }]}>{city}{mahalle ? `, ${mahalle}` : ''}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.detailDivider, { backgroundColor: borderSub }]} />
            <View style={styles.detailGrid}>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: subText }]}>E-posta</Text>
                <Text style={[styles.detailValue, { color: textColor }]} numberOfLines={1}>{profile?.email ?? 'demo@momino.com'}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: subText }]}>Telefon</Text>
                <Text style={[styles.detailValue, { color: textColor }]}>{profile?.phone ?? '0532 111 22 33'}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: subText }]}>Şirket topluluk kodu</Text>
                <Text style={[styles.detailValue, { color: textColor }]}>{companyCode}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Çocuğumun Profili */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: textColor }]}>Çocuğumun Profili</Text>
          <View style={[styles.childCard, { backgroundColor: cardBg, borderColor: primary5 }]}>
            <View style={styles.childRow}>
              <View style={[styles.childAvatarWrap]}>
                <View style={[styles.childAvatar, { overflow: 'hidden' }]}>
                  <Image
                    source={require('../../assets/images/baby_osman.png')}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                </View>
              </View>
              <View style={styles.childInfo}>
                <View style={styles.childTitleRow}>
                  <View>
                    <Text style={[styles.childName, { color: textColor }]}>{childName}, {childAge}</Text>
                    <Text style={[styles.childMeta, { color: subText }]}>Cinsiyet: {childGender}</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: colors.pastelPink }]}>
                    <Text style={[styles.badgeText, { color: colors.primary }]}>Okul Öncesi</Text>
                  </View>
                </View>
                <View style={styles.thisMonthScoreRow}>
                  <Text style={[styles.thisMonthScoreLabel, { color: subText }]}>Bu ayki puan: </Text>
                  <Text style={[styles.thisMonthScoreValue, { color: colors.primary }]}>{thisMonthScore}</Text>
                </View>
                {(kreşler.length > 0 || kurslar.length > 0 || klinikler.length > 0) && (
                  <View style={styles.tagRow}>
                    {kreşler.slice(0, 2).map((k) => (
                      <View key={k.id} style={[styles.tag, { backgroundColor: colors.pastelBlue }]}>
                        <Text style={[styles.tagText, { color: colors.blue[500] }]} numberOfLines={1}>🏫 {k.title}</Text>
                      </View>
                    ))}
                    {kurslar.slice(0, 2).map((k) => (
                      <View key={k.id} style={[styles.tag, { backgroundColor: colors.pastelOrange }]}>
                        <Text style={[styles.tagText, { color: colors.orange[500] }]} numberOfLines={1}>🎨 {k.title}</Text>
                      </View>
                    ))}
                    {klinikler.slice(0, 2).map((k) => (
                      <View key={k.id} style={[styles.tag, { backgroundColor: colors.pastelPurple }]}>
                        <Text style={[styles.tagText, { color: colors.primaryPurple }]} numberOfLines={1}>🏥 {k.title}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>

        {/* Analiz - AI: Yetenekler + Duygusal Tepki + Öğrenme/Karar */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: textColor }]}>Analiz - AI</Text>
          <View style={[styles.aiCard, { backgroundColor: cardBg }]}>
            <View style={styles.yeteneklerBlock}>
              <Text style={[styles.learningCaption, { color: textColor, fontWeight: '700' }]}>YETENEKLER</Text>
              <View style={styles.yeteneklerTags}>
                <View style={[styles.yeteneklerTag, { backgroundColor: primary10 }]}>
                  <Text style={[styles.yeteneklerTagText, { color: textColor }]}>Problem çözme</Text>
                </View>
                <View style={[styles.yeteneklerTag, { backgroundColor: primary10 }]}>
                  <Text style={[styles.yeteneklerTagText, { color: textColor }]}>Yaratıcı düşünme</Text>
                </View>
                <View style={[styles.yeteneklerTag, { backgroundColor: primary10 }]}>
                  <Text style={[styles.yeteneklerTagText, { color: textColor }]}>Hızlı karar verme</Text>
                </View>
              </View>
            </View>
            <View style={styles.barBlock}>
              <View style={styles.barHeader}>
                <Text style={[styles.barLabel, { color: textColor }]}>Duygusal Tepki</Text>
                <Text style={[styles.barPercent, { color: colors.success }]}>Dengeli</Text>
              </View>
              <View style={[styles.barTrack, { backgroundColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
                <View style={[styles.barFill, { width: '70%', backgroundColor: colors.success }]} />
              </View>
            </View>
            <View style={[styles.learningRow, { borderTopColor: borderSub }]}>
              <View style={styles.learningItem}>
                <Text style={[styles.learningCaption, { color: subText }]}>ÖĞRENME STİLİ</Text>
                <Text style={[styles.learningValue, { color: textColor }]}>Görsel / İşitsel</Text>
              </View>
              <View style={[styles.learningDivider, { backgroundColor: borderSub }]} />
              <View style={styles.learningItem}>
                <Text style={[styles.learningCaption, { color: subText }]}>KARAR VERME</Text>
                <Text style={[styles.learningValue, { color: textColor }]}>Hızlı & Analitik</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Çocuk hakkında analizler - tıklanınca oyun ve yüzde (mevcut özellik) */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: textColor }]}>Çocuk hakkında analizler</Text>
          <Text style={[styles.sectionSubtitle, { color: subText }]}>Üstüne tıklayarak hangi oyundan hangi yüzde geldiğini görebilirsiniz.</Text>
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.analyticsGrid}>
              {PROFILE_ANALYSES.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.analyticsItem}
                  onPress={() => setTappedAnalysis(item)}
                  activeOpacity={0.7}
                >
                  <CircularProgress value={item.percent} color={colors.primary} size={72} />
                  <Text style={[styles.analyticsLabel, { color: subText }]}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Gelişim süreci - çizgi grafik, noktaya tıklanınca popup */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: textColor }]}>Gelişim süreci</Text>
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <MonthlyProgressChart
              isDark={isDark}
              onPointPress={(p) => setChartPointPopup(p)}
            />
          </View>
        </View>

        {/* Grafik noktası popup - bu puanın analiz skorlarına etkisi */}
        <Modal visible={!!chartPointPopup} transparent animationType="fade">
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setChartPointPopup(null)}
          >
            <View style={[styles.chartPopupContent, { backgroundColor: cardBg }]} onStartShouldSetResponder={() => true}>
              {chartPointPopup && (
                <>
                  <Text style={[styles.chartPopupTitle, { color: textColor }]}>
                    {chartPointPopup.monthLabel || chartPointPopup.month} – Puan: %{chartPointPopup.value}
                  </Text>
                  <Text style={[styles.chartPopupSubtitle, { color: subText }]}>
                    Bu ayki puanın çocuk analiz skorlarına etkisi:
                  </Text>
                  {(MONTHLY_EFFECTS[chartPointPopup.month] || []).map((e, i) => (
                    <View key={i} style={styles.chartPopupRow}>
                      <Text style={[styles.chartPopupLabel, { color: textColor }]}>{e.name}</Text>
                      <Text style={[styles.chartPopupEffect, { color: colors.success }]}>{e.effect}</Text>
                    </View>
                  ))}
                  <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setChartPointPopup(null)}>
                    <Text style={styles.modalCloseText}>Kapat</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </TouchableOpacity>
        </Modal>

        {/* Gelişim raporu - sadece butonlar */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: textColor }]}>Gelişim raporu</Text>
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.reportButtonsRow}>
              <TouchableOpacity style={[styles.pdfBtn, { backgroundColor: primary10 }]} activeOpacity={0.8}>
                <MaterialIcons name="picture-as-pdf" size={20} color={colors.primary} />
                <Text style={[styles.pdfBtnText, { color: colors.primary }]}>PDF indir</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.pdfBtn, styles.shareBtn, { backgroundColor: primary10 }]} activeOpacity={0.8}>
                <MaterialIcons name="share" size={20} color={colors.primary} />
                <Text style={[styles.pdfBtnText, { color: colors.primary }]}>Pedagogunla paylaş</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Ayarlar listesi - HTML stili */}
        <View style={styles.section}>
          <View style={[styles.settingsCard, { backgroundColor: cardBg }]}>
            <TouchableOpacity style={[styles.settingRow, { borderBottomColor: borderSub }]} activeOpacity={0.7}>
              <MaterialIcons name="person" size={22} color={subText} />
              <Text style={[styles.settingText, { color: textColor }]}>Profil Düzenle</Text>
              <MaterialIcons name="chevron-right" size={22} color={colors.slate[300]} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.settingRow, { borderBottomColor: borderSub }]} activeOpacity={0.7}>
              <MaterialIcons name="child-care" size={22} color={subText} />
              <Text style={[styles.settingText, { color: textColor }]}>Çocuk Yönetimi</Text>
              <MaterialIcons name="chevron-right" size={22} color={colors.slate[300]} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.settingRow, { borderBottomColor: borderSub }]} activeOpacity={0.7}>
              <MaterialIcons name="notifications" size={22} color={subText} />
              <Text style={[styles.settingText, { color: textColor }]}>Bildirim Ayarları</Text>
              <MaterialIcons name="chevron-right" size={22} color={colors.slate[300]} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.settingRow, styles.settingRowLast]} activeOpacity={0.7}>
              <MaterialIcons name="security" size={22} color={subText} />
              <Text style={[styles.settingText, { color: textColor }]}>Gizlilik Ayarları</Text>
              <MaterialIcons name="chevron-right" size={22} color={colors.slate[300]} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <Modal visible={!!tappedAnalysis} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setTappedAnalysis(null)}>
          <View style={[styles.modalContent, { backgroundColor: cardBg }]} onStartShouldSetResponder={() => true}>
            {tappedAnalysis && (
              <>
                <Text style={[styles.modalTitle, { color: textColor }]}>{tappedAnalysis.name}</Text>
                <View style={styles.modalRow}>
                  <Text style={[styles.modalLabel, { color: subText }]}>Toplam skor</Text>
                  <Text style={[styles.modalValue, { color: colors.primary }]}>{tappedAnalysis.percent}%</Text>
                </View>
                <Text style={[styles.modalSectionLabel, { color: subText }]}>Oyunların yüzdesel etkisi</Text>
                {(tappedAnalysis.gameEffects && tappedAnalysis.gameEffects.length > 0) ? (
                  tappedAnalysis.gameEffects.map((item, idx) => (
                    <View key={idx} style={styles.modalEffectRow}>
                      <Text style={[styles.modalEffectGame, { color: textColor }]} numberOfLines={1}>{item.gameTitle}</Text>
                      <Text style={[styles.modalEffectValue, { color: item.effect >= 0 ? colors.success : '#dc2626' }]}>
                        {item.effect >= 0 ? `+${item.effect}%` : `-${Math.abs(item.effect)}%`}
                      </Text>
                    </View>
                  ))
                ) : (
                  <View style={styles.modalEffectRow}>
                    <Text style={[styles.modalEffectGame, { color: textColor }]}>{tappedAnalysis.gameTitle}</Text>
                    <Text style={[styles.modalEffectValue, { color: colors.primary }]}>{tappedAnalysis.percent}%</Text>
                  </View>
                )}
                <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setTappedAnalysis(null)}>
                  <Text style={styles.modalCloseText}>Kapat</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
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
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerSpacer: { width: 40, height: 40 },
  headerTitle: { fontSize: 20, fontWeight: '700' },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  section: { paddingHorizontal: 16, paddingVertical: 8 },
  sectionHeading: { fontSize: 16, fontWeight: '600', marginBottom: 12, paddingHorizontal: 4 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, paddingHorizontal: 4 },
  weeklyLabel: { fontSize: 12, fontWeight: '500' },
  sectionSubtitle: { fontSize: 13, marginBottom: 10 },

  motherCard: {
    borderRadius: 16,
    padding: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  decorCircle: {
    position: 'absolute',
    top: -24,
    right: -24,
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  motherRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatarWrap: { position: 'relative' },
  motherAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary + '15',
  },
  avatarEditBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    padding: 6,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.white,
  },
  motherInfo: { flex: 1 },
  motherName: { fontSize: 18, fontWeight: '700', marginBottom: 2 },
  motherRole: { fontSize: 14, marginBottom: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { fontSize: 12 },
  detailDivider: { height: 1, marginTop: 16, marginBottom: 12 },
  detailGrid: { gap: 10 },
  detailItem: {},
  detailLabel: { fontSize: 11, marginBottom: 2 },
  detailValue: { fontSize: 14, fontWeight: '600' },

  childCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  childRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 16 },
  childAvatarWrap: {},
  childAvatar: {
    width: 64,
    height: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childInfo: { flex: 1 },
  childTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  childName: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  childMeta: { fontSize: 12 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start' },
  badgeText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  tag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  tagText: { fontSize: 10 },

  aiCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  barBlock: { marginBottom: 16 },
  barHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  barLabel: { fontSize: 12, fontWeight: '600' },
  barPercent: { fontSize: 12, fontWeight: '600' },
  barTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  learningRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingTop: 16, marginTop: 8, borderTopWidth: 1 },
  learningItem: { alignItems: 'center' },
  learningCaption: { fontSize: 10, letterSpacing: 0.5, marginBottom: 4 },
  learningValue: { fontSize: 14, fontWeight: '600' },
  learningDivider: { width: 1, height: 32 },

  card: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  analyticsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  analyticsItem: { alignItems: 'center', width: '48%', marginBottom: 16 },
  percentText: { fontSize: 14, fontWeight: '700' },
  analyticsLabel: { fontSize: 12, marginTop: 4 },

  chartContainer: { paddingVertical: 8, alignItems: 'center' },
  lineChartWrap: { position: 'relative' },
  chartPointTouch: { position: 'absolute', borderRadius: TOUCH_SIZE / 2 },
  chartYLabels: { position: 'absolute', left: 0, top: 0 },
  chartYLabel: { position: 'absolute', left: 0, fontSize: 10, fontWeight: '600' },
  comboChartLabels: { flexDirection: 'row', marginTop: 8, width: CHART_WIDTH, paddingHorizontal: 32 },
  comboChartMonthLabel: { flex: 1, fontSize: 11, fontWeight: '600', textAlign: 'center' },
  thisMonthScoreRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 6 },
  thisMonthScoreLabel: { fontSize: 13 },
  thisMonthScoreValue: { fontSize: 18, fontWeight: '700' },
  chartPopupContent: { marginHorizontal: 24, borderRadius: 16, padding: 20 },
  chartPopupTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  chartPopupSubtitle: { fontSize: 13, marginBottom: 12 },
  chartPopupRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)' },
  chartPopupLabel: { fontSize: 15 },
  chartPopupEffect: { fontSize: 15, fontWeight: '700' },

  yeteneklerBlock: { marginBottom: 16 },
  yeteneklerTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  yeteneklerTag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 9999 },
  yeteneklerTagText: { fontSize: 13, fontWeight: '600' },

  reportGrid: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  reportSmallCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  reportSmallTitle: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  reportSmallText: { fontSize: 11, lineHeight: 16 },
  recommendedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  recommendedIconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  recommendedText: { flex: 1 },
  recommendedTitle: { fontSize: 12, fontWeight: '700', marginBottom: 2 },
  recommendedDesc: { fontSize: 11 },

  reportButtonsRow: { flexDirection: 'row', gap: 12 },
  pdfBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  shareBtn: {},
  pdfBtnText: { fontWeight: '700' },

  muted: { fontSize: 14 },
  friendRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  value: { fontSize: 16, fontWeight: '600' },

  settingsCard: { borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16, gap: 12, borderBottomWidth: 1 },
  settingRowLast: { borderBottomWidth: 0 },
  settingText: { flex: 1, fontSize: 14, fontWeight: '500' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 },
  modalContent: { borderRadius: 16, padding: 24 },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
  modalRow: { marginBottom: 12 },
  modalLabel: { fontSize: 12, marginBottom: 2 },
  modalValue: { fontSize: 16, fontWeight: '600' },
  modalSectionLabel: { fontSize: 12, marginBottom: 8, marginTop: 4, fontWeight: '600' },
  modalEffectRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 12, backgroundColor: 'transparent', borderRadius: 8, marginBottom: 4 },
  modalEffectGame: { fontSize: 14, flex: 1, marginRight: 12 },
  modalEffectValue: { fontSize: 15, fontWeight: '700' },
  modalCloseBtn: { marginTop: 20, paddingVertical: 12, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center' },
  modalCloseText: { color: colors.white, fontWeight: '700' },
});
