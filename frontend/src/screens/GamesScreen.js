import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Dimensions,
  Modal,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { colors } from '../theme/colors';
import { useProfile } from '../context/ProfileContext';
import { getRoadmapItems, AGES } from '../data/gamesByAge';

const ROADMAP_ORANGE = colors.primary;
const ROADMAP_ACTIVE_YELLOW = '#FACC15';
const ROADMAP_GREY = '#E5E5E5';
const ROADMAP_GREY_DARK = '#B0B0B0';
const NODE_SIZE = 52;
const BIG_NODE_SIZE = 72;
const RING_STROKE = 6;
const PATH_HEIGHT = 1150;
const SCREEN_WIDTH = Dimensions.get('window').width;
const GREY_NODES_OFFSET_Y = 28;
const BIG_NODE_FULL = BIG_NODE_SIZE + RING_STROKE * 4;

/** Tamamlanan görevler için mock analiz raporu (index 0, 1, 2) */
function getTaskAnalysisReport(index) {
  const reports = [
    {
      timeSpent: '4 dk 32 sn',
      accuracyRate: 87,
      errorCount: 2,
      attemptCount: 4,
      aiInsights: 'Dürtü kontrolü bu yaş için iyi seviyede. Çürük meyve tepkisi ortalama 340 ms; çeldiricilere direnç güçlü. Öneri: Zorluk seviyesi artırılabilir.',
    },
    {
      timeSpent: '3 dk 18 sn',
      accuracyRate: 92,
      errorCount: 1,
      attemptCount: 3,
      aiInsights: 'Görsel arama ve seçici dikkat skorları yaş grubu ortalamasının üzerinde. Hedef nesneyi hızlı ayırt ediyor. Takip önerisi: Benzer görevlerde süre kısıtı eklenebilir.',
    },
    {
      timeSpent: '5 dk 05 sn',
      accuracyRate: 78,
      errorCount: 4,
      attemptCount: 6,
      aiInsights: 'Çeldirici engelleme görevinde orta düzey performans. Yanlış yön seçimleri genelde çeldiriciler yoğunlaştığında artıyor. AI önerisi: Flanker benzeri kısa seanslar haftada 2–3 kez tekrarlanabilir.',
    },
    {
      timeSpent: '3 dk 12 sn',
      accuracyRate: 95,
      errorCount: 0,
      attemptCount: 1,
      aiInsights: 'Dürtü kontrolü ve sabır testini başarıyla tamamladı. Bekleme süresince ekrana dokunmayarak öz-denetim becerisini kanıtladı. Öneri: Daha uzun bekleme süreleri veya çift görevli sabır oyunları denenebilir.',
    },
  ];
  return reports[index] || reports[0];
}

/** Yay üzerinde nokta: quadratic bezier P0->P1->P2, t in [0,1] */
function pointOnQuad(p0, p1, p2, t) {
  const x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x;
  const y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y;
  return { x, y };
}

/** Cubic bezier P0->P1->P2->P3, t in [0,1] */
function pointOnCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const x = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
  const y = u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y;
  return { x, y };
}

function dist(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

const PATH_SAMPLES = 200;

/** Quad segment: 0..1 arası örnekleme, kümülatif yay uzunluğu */
function sampleQuad(p0, p1, p2) {
  const pts = [];
  let cum = 0;
  pts.push({ t: 0, s: 0, ...pointOnQuad(p0, p1, p2, 0) });
  for (let k = 1; k <= PATH_SAMPLES; k++) {
    const t = k / PATH_SAMPLES;
    const pt = pointOnQuad(p0, p1, p2, t);
    cum += dist(pts[pts.length - 1], pt);
    pts.push({ t, s: cum, ...pt });
  }
  return pts;
}

/** Cubic segment: 0..1 arası örnekleme, kümülatif yay uzunluğu */
function sampleCubic(p0, p1, p2, p3) {
  const pts = [];
  let cum = 0;
  pts.push({ t: 0, s: 0, ...pointOnCubic(p0, p1, p2, p3, 0) });
  for (let k = 1; k <= PATH_SAMPLES; k++) {
    const t = k / PATH_SAMPLES;
    const pt = pointOnCubic(p0, p1, p2, p3, t);
    cum += dist(pts[pts.length - 1], pt);
    pts.push({ t, s: cum, ...pt });
  }
  return pts;
}

/** Örnek dizisinde s yay uzunluğuna karşılık gelen (x,y) noktası */
function pointAtArcLength(samples, s) {
  if (s <= 0) return { x: samples[0].x, y: samples[0].y };
  const total = samples[samples.length - 1].s;
  if (s >= total) return { x: samples[samples.length - 1].x, y: samples[samples.length - 1].y };
  let i = 0;
  while (i < samples.length - 1 && samples[i + 1].s < s) i++;
  const a = samples[i];
  const b = samples[i + 1];
  const frac = (b.s - a.s) > 0 ? (s - a.s) / (b.s - a.s) : 0;
  return {
    x: a.x + frac * (b.x - a.x),
    y: a.y + frac * (b.y - a.y),
  };
}

/** Örnek dizisinde t parametresine karşılık gelen yay uzunluğu s */
function getSAtT(samples, t) {
  if (t <= 0) return 0;
  if (t >= 1) return samples[samples.length - 1].s;
  let i = 0;
  while (i < samples.length - 1 && samples[i + 1].t < t) i++;
  const a = samples[i];
  const b = samples[i + 1];
  const frac = (b.t - a.t) > 0 ? (t - a.t) / (b.t - a.t) : 0;
  return a.s + frac * (b.s - a.s);
}

/** t0..t1 arası yay uzunluğu (quad) */
function arcLengthQuad(p0, p1, p2, t0, t1) {
  const pts = sampleQuad(p0, p1, p2);
  const s0 = getSAtT(pts, t0);
  const s1 = getSAtT(pts, t1);
  return Math.abs(s1 - s0);
}

/** Yay uzunluğuna göre eşit aralıklı t değerleri (quadratic) */
function getTByArcLengthQuad(p0, p1, p2, numPoints) {
  const pts = sampleQuad(p0, p1, p2);
  const total = pts[pts.length - 1].s;
  const result = [];
  for (let i = 0; i < numPoints; i++) {
    const target = ((i + 1) / (numPoints + 1)) * total;
    let idx = 0;
    while (idx < pts.length - 1 && pts[idx + 1].s < target) idx++;
    const a = pts[idx];
    const b = pts[idx + 1];
    const frac = (b.s - a.s) > 0 ? (target - a.s) / (b.s - a.s) : 0;
    result.push(a.t + frac * (b.t - a.t));
  }
  return result;
}

/** Yay uzunluğuna göre eşit aralıklı t değerleri (cubic) */
function getTByArcLengthCubic(p0, p1, p2, p3, numPoints) {
  const pts = sampleCubic(p0, p1, p2, p3);
  const total = pts[pts.length - 1].s;
  const result = [];
  for (let i = 0; i < numPoints; i++) {
    const target = ((i + 1) / (numPoints + 1)) * total;
    let idx = 0;
    while (idx < pts.length - 1 && pts[idx + 1].s < target) idx++;
    const a = pts[idx];
    const b = pts[idx + 1];
    const frac = (b.s - a.s) > 0 ? (target - a.s) / (b.s - a.s) : 0;
    result.push(a.t + frac * (b.t - a.t));
  }
  return result;
}

export default function GamesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const { profile, completedCount } = useProfile();
  const childName = profile?.childName ?? 'Osman';
  const childAge = profile?.childAge ?? 4;
  const [taskAnalysisPopupIndex, setTaskAnalysisPopupIndex] = useState(null);

  const roadmapItems = getRoadmapItems();
  const totalGames = roadmapItems.length;
  const progressPercent = totalGames > 0 ? Math.min(100, Math.round((completedCount / totalGames) * 100) + (completedCount > 3 ? 8 : 0)) : 0;
  const currentIndex = Math.min(completedCount, totalGames - 1);
  const currentItem = roadmapItems[currentIndex];

  const leftArcItems = roadmapItems.filter((i) => i.age === 4);
  const rightArcItems = roadmapItems.filter((i) => i.age !== 4);

  const sectionNumber = currentItem ? AGES.indexOf(currentItem.age) + 1 : 1;
  const unitInSection = currentItem
    ? roadmapItems.filter((i) => i.age === currentItem.age).indexOf(currentItem) + 1
    : 1;

  const bg = isDark ? colors.backgroundDark : '#FFFFFF';
  const textColor = isDark ? colors.slate[100] : colors.slate[900];
  const subText = isDark ? colors.slate[400] : colors.slate[600];
  const cardBg = isDark ? colors.slate[800] : colors.white;

  const handlePlayCurrent = () => {
    if (completedCount === 3) {
      console.log('Navigating to CatPatienceGame...');
      navigation.navigate('CatPatienceGame');
    } else if (completedCount === 4) {
      console.log('Navigating to FindOziGame...');
      navigation.navigate('FindOziGame');
    } else {
      console.log('Navigating to generic GamePlay:', currentItem?.slug);
      navigation.navigate('GamePlay', { gameSlug: currentItem.slug, age: currentItem.age });
    }
  };

  const greyIcons = ['menu-book', 'psychology', 'lock', 'star', 'menu-book', 'sports-esports', 'emoji-events', 'lock'];

  const contentWidth = SCREEN_WIDTH - 40;
  const centerX = contentWidth / 2;
  // Yol haritasını sayfada ortalayıp sağa yaklaştırmak için x offset (sola kaydırma)
  const pathOffsetX = contentWidth * 0.1;
  // Turuncu balon sol üste: ekstra sola ve yukarı
  const orangeBubbleLeft = contentWidth * 0.06;
  const orangeBubbleTopOffset = -24;
  // Kıvrımlı yol: belirgin S-eğrileri (önce sağa, ortada sola, sonra sağa)
  const junction = { x: contentWidth * 0.84 - pathOffsetX, y: PATH_HEIGHT * 0.34 };
  const ctrlLeft = { x: centerX + contentWidth * 0.42 - pathOffsetX, y: PATH_HEIGHT * 0.16 };
  const p2Right = { x: contentWidth * 0.88 - pathOffsetX, y: PATH_HEIGHT - 10 };
  const ctrlRight1 = { x: contentWidth * 0.18 - pathOffsetX, y: PATH_HEIGHT * 0.52 };
  const ctrlRight2 = { x: contentWidth * 0.82 - pathOffsetX, y: PATH_HEIGHT * 0.78 };
  const p0X = centerX - pathOffsetX;
  const arcPath = `M ${p0X} 0 Q ${ctrlLeft.x} ${ctrlLeft.y} ${junction.x} ${junction.y} C ${ctrlRight1.x} ${ctrlRight1.y} ${ctrlRight2.x} ${ctrlRight2.y} ${p2Right.x} ${p2Right.y}`;

  const nLeft = leftArcItems.length;
  const nRight = rightArcItems.length;
  const p0Left = { x: p0X, y: 0 };
  const quadSamples = sampleQuad(p0Left, ctrlLeft, junction);
  const cubicSamples = sampleCubic(junction, ctrlRight1, ctrlRight2, p2Right);
  const L_quad = quadSamples[quadSamples.length - 1].s;
  const L_cubic = cubicSamples[cubicSamples.length - 1].s;
  const totalPathLength = L_quad + L_cubic;

  const leftTValues = nLeft <= 1 ? [0.5] : getTByArcLengthQuad(p0Left, ctrlLeft, junction, nLeft);
  const rightTValues = nRight <= 1 ? [0.5] : getTByArcLengthCubic(junction, ctrlRight1, ctrlRight2, p2Right, nRight);

  // 1. ve 2. yuvarlak arası yay uzunluğu = tüm düğümler arası adım
  let step;
  if (nLeft >= 2) {
    step = getSAtT(quadSamples, leftTValues[1]) - getSAtT(quadSamples, leftTValues[0]);
  } else if (nLeft === 1 && nRight >= 1) {
    const s0 = getSAtT(quadSamples, leftTValues[0]);
    const s1 = L_quad + getSAtT(cubicSamples, rightTValues[0]);
    step = s1 - s0;
  } else if (nRight >= 2) {
    step = getSAtT(cubicSamples, rightTValues[1]) - getSAtT(cubicSamples, rightTValues[0]);
  } else {
    step = totalPathLength / Math.max(1, nLeft + nRight - 1);
  }
  const totalNodes = nLeft + nRight;
  if (step <= 0 || !Number.isFinite(step)) step = totalPathLength / Math.max(1, totalNodes - 1);

  const getPointAtArcLength = (s) => {
    const clamped = Math.min(Math.max(0, s), totalPathLength);
    if (clamped <= L_quad) return pointAtArcLength(quadSamples, clamped);
    return pointAtArcLength(cubicSamples, clamped - L_quad);
  };

  const LAST_NODES_EXTRA_GAP = 95;
  const allNodePositions = [];
  for (let i = 0; i < totalNodes; i++) {
    const s = i === totalNodes - 1
      ? Math.min((totalNodes - 1) * step + LAST_NODES_EXTRA_GAP, totalPathLength)
      : Math.min(i * step, totalPathLength);
    allNodePositions.push(getPointAtArcLength(s));
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { backgroundColor: cardBg, paddingTop: insets.top + 16 }]}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Oyunlar</Text>
        <TouchableOpacity style={styles.trophyBtn}>
          <MaterialIcons name="emoji-events" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {/* Üst: çocuk + ilerleme */}
        <View style={[styles.topCard, { backgroundColor: cardBg }]}>
          <View style={styles.topRow}>
            <View>
              <Text style={[styles.childName, { color: textColor }]}>{childName}</Text>
              <Text style={[styles.childAge, { color: subText }]}>{childAge} yaş</Text>
            </View>
            <View style={styles.progressCircleWrap}>
              <Text style={[styles.progressPercent, { color: colors.primary }]}>{progressPercent}%</Text>
              <Text style={[styles.progressLabel, { color: subText }]}>ilerleme</Text>
            </View>
          </View>
          <View style={[styles.progressBarBg, { backgroundColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%`, backgroundColor: colors.primary }]} />
          </View>
        </View>

        {/* Aktif ünite bannerı (turuncu) */}
        {currentItem && (
          <>
            <View style={[styles.unitBanner, { backgroundColor: ROADMAP_ORANGE }]}>
              <View style={styles.unitBannerTextWrap}>
                <Text style={styles.unitBannerTitle}>
                  {(completedCount === 4 || completedCount === 5) ? "4 yıl 4. ay" : `${currentItem?.age ?? 4} yıl ${unitInSection}. ay`}
                </Text>
                <Text style={styles.unitBannerSubtitle} numberOfLines={1}>
                  {completedCount === 4 ? "Ozi'yi Bul" : currentItem.title}
                </Text>
              </View>
              <View style={styles.unitBannerIcon}>
                <MaterialIcons name="assignment" size={24} color="#FFFFFF" />
              </View>
            </View>

            {/* Level up / Oyuna başla balonu (turuncu) */}
            <TouchableOpacity style={[styles.levelUpBubble, { backgroundColor: ROADMAP_ORANGE }]} onPress={handlePlayCurrent} activeOpacity={0.85}>
              <Text style={styles.levelUpText}>OYUNA BAŞLA</Text>
            </TouchableOpacity>
          </>
        )}

        <View style={{ height: 40 }} />

        {/* Yay şeklinde rota + gri düğümler (solda maskotlar, boşluklarda güneş/bulut/ağaç) */}
        <View style={[styles.arcPathContainer, { width: contentWidth, height: PATH_HEIGHT }]}>
          {/* Boşluklara dekoratif bulut, ağaç simgeleri */}
          <View style={[styles.decoIconWrap, { left: 12, top: 320 }]} pointerEvents="none">
            <MaterialIcons name="cloud" size={48} color="#E8E8E8" />
          </View>
          <View style={[styles.decoIconWrap, { left: 6, top: 580 }]} pointerEvents="none">
            <MaterialIcons name="park" size={52} color="#C8E6C9" />
          </View>
          <View style={[styles.decoIconWrap, styles.decoIconRight, { right: 20, top: 180 }]} pointerEvents="none">
            <MaterialIcons name="wb-sunny" size={32} color="#FFF3E0" />
          </View>
          <View style={[styles.decoIconWrap, styles.decoIconRight, { right: 16, top: 480 }]} pointerEvents="none">
            <MaterialIcons name="cloud" size={40} color="#EEEEEE" />
          </View>
          {/* 1. maskot (M tutan): Sabırlı Kedi hizasında solda */}
          {allNodePositions.length > 0 && (() => {
            const MASCOT_UP = 60;
            const sabirliKediIndex = roadmapItems.findIndex((i) => i.slug === 'sabirli-kedi');
            const idx = sabirliKediIndex >= 0 ? sabirliKediIndex : 3;
            const nodeY = allNodePositions[idx].y + GREY_NODES_OFFSET_Y;
            const top = nodeY - 112 - MASCOT_UP;
            return (
              <View style={[styles.mascotWrap, { top }]} pointerEvents="none">
                <Image
                  source={require('../../assets/mascot.png')}
                  style={styles.mascotImage}
                  resizeMode="contain"
                />
              </View>
            );
          })()}
          {/* 2. maskot (şapkalı turuncu): 7 yaş en kısa yol hizasında solda */}
          {allNodePositions.length > 0 && (() => {
            const MASCOT_UP = 60;
            const lastIdx = allNodePositions.length - 1;
            const nodeY = allNodePositions[lastIdx].y + GREY_NODES_OFFSET_Y;
            const top = nodeY - 112 - MASCOT_UP;
            return (
              <View style={[styles.mascotWrap, { top }]} pointerEvents="none">
                <Image
                  source={require('../../assets/mascot2.png')}
                  style={styles.mascotImage}
                  resizeMode="contain"
                />
              </View>
            );
          })()}
          <Svg width={contentWidth} height={PATH_HEIGHT} style={StyleSheet.absoluteFill}>
            <G transform={`translate(0, ${GREY_NODES_OFFSET_Y})`}>
              {/* Tüm yol çizgileri gri */}
              <Path
                d={arcPath}
                fill="none"
                stroke={isDark ? colors.slate[500] : ROADMAP_GREY}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </G>
          </Svg>
          {roadmapItems.map((item, index) => {
            if (index === roadmapItems.length - 1) return null;
            const pos = allNodePositions[index];
            if (!pos) return null;
            const isCompleted = index < completedCount;
            const isActive = index === completedCount;
            const isLocked = index > completedCount;
            const y = pos.y + GREY_NODES_OFFSET_Y;
            let nodeBg = isDark ? colors.slate[600] : ROADMAP_GREY;
            let iconName = greyIcons[index % greyIcons.length];
            let iconColor = isDark ? colors.slate[400] : ROADMAP_GREY_DARK;
            if (isCompleted) {
              nodeBg = ROADMAP_ORANGE;
              iconName = 'check-circle';
              iconColor = '#FFFFFF';
            } else if (isActive) {
              nodeBg = ROADMAP_ACTIVE_YELLOW;
              iconColor = '#1f2937';
            } else if (isLocked) {
              iconName = 'lock';
              iconColor = isDark ? colors.slate[500] : '#9CA3AF';
            }
            const size = isActive ? BIG_NODE_SIZE : NODE_SIZE;
            const nodeContent = (
              <View style={[
                styles.greyNode,
                {
                  backgroundColor: nodeBg,
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                },
                isLocked && styles.lockedNode,
              ]}>
                {isActive && (
                  <View style={{ position: 'absolute', top: -RING_STROKE, left: -RING_STROKE }}>
                    <Svg width={size + RING_STROKE * 2} height={size + RING_STROKE * 2}>
                      <Circle
                        cx={(size + RING_STROKE * 2) / 2}
                        cy={(size + RING_STROKE * 2) / 2}
                        r={(size + RING_STROKE) / 2}
                        fill="none"
                        stroke={isDark ? colors.slate[600] : ROADMAP_GREY}
                        strokeWidth={RING_STROKE}
                        opacity={0.3}
                      />
                      <G transform={`rotate(-90 ${(size + RING_STROKE * 2) / 2} ${(size + RING_STROKE * 2) / 2})`}>
                        <Circle
                          cx={(size + RING_STROKE * 2) / 2}
                          cy={(size + RING_STROKE * 2) / 2}
                          r={(size + RING_STROKE) / 2}
                          fill="none"
                          stroke={ROADMAP_ORANGE}
                          strokeWidth={RING_STROKE}
                          strokeDasharray={`${(progressPercent / 100) * Math.PI * (size + RING_STROKE)} ${Math.PI * (size + RING_STROKE)}`}
                          strokeLinecap="round"
                        />
                      </G>
                    </Svg>
                  </View>
                )}
                <MaterialIcons name={iconName} size={isActive ? 32 : 24} color={iconColor} />
              </View>
            );

            return (
              <React.Fragment key={`node-${item.age}-${item.slug}-${index}`}>
                <View style={[
                  styles.arcNodeWrap,
                  {
                    left: pos.x - size / 2,
                    top: y - size / 2,
                    width: size,
                    height: size,
                  }
                ]}>
                  {isCompleted ? (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => setTaskAnalysisPopupIndex(index)}
                      style={[styles.arcNodeTouch, { width: size, height: size }]}
                    >
                      {nodeContent}
                    </TouchableOpacity>
                  ) : isActive ? (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={handlePlayCurrent}
                      style={[styles.arcNodeTouch, { width: size, height: size }]}
                    >
                      {nodeContent}
                    </TouchableOpacity>
                  ) : (
                    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>{nodeContent}</View>
                  )}
                </View>
              </React.Fragment>
            );
          })}
        </View>

        <View style={{ height: 240 }} />
        {completedCount > 0 && (
          <TouchableOpacity style={styles.reportLink} onPress={() => navigation.navigate('Profile')}>
            <MaterialIcons name="assessment" size={20} color={colors.primary} />
            <Text style={[styles.reportLinkText, { color: colors.primary }]}>Gelişim raporunu gör</Text>
          </TouchableOpacity>
        )}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Tamamlanan görev analiz popup */}
      <Modal
        visible={taskAnalysisPopupIndex !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setTaskAnalysisPopupIndex(null)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.modalOverlay}
          onPress={() => setTaskAnalysisPopupIndex(null)}
        >
          <View
            style={[styles.taskAnalysisPopup, { backgroundColor: cardBg }]}
            onStartShouldSetResponder={() => true}
          >
            {taskAnalysisPopupIndex !== null && (() => {
              const item = roadmapItems[taskAnalysisPopupIndex];
              const report = getTaskAnalysisReport(taskAnalysisPopupIndex);
              if (!item || !report) return null;
              return (
                <>
                  <View style={styles.taskAnalysisHeader}>
                    <Text style={[styles.taskAnalysisTitle, { color: textColor }]}>{item.ageTitle} – {item.title}</Text>
                    <TouchableOpacity onPress={() => setTaskAnalysisPopupIndex(null)} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                      <MaterialIcons name="close" size={24} color={subText} />
                    </TouchableOpacity>
                  </View>
                  <ScrollView style={styles.taskAnalysisScroll} showsVerticalScrollIndicator={false}>
                    <View style={[styles.taskAnalysisRow, { borderBottomColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
                      <MaterialIcons name="timer" size={20} color={colors.primary} />
                      <Text style={[styles.taskAnalysisLabel, { color: subText }]}>Geçirilen süre</Text>
                      <Text style={[styles.taskAnalysisValue, { color: textColor }]}>{report.timeSpent}</Text>
                    </View>
                    <View style={[styles.taskAnalysisRow, { borderBottomColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
                      <MaterialIcons name="check-circle" size={20} color={colors.primary} />
                      <Text style={[styles.taskAnalysisLabel, { color: subText }]}>Görev doğruluk oranı</Text>
                      <Text style={[styles.taskAnalysisValue, { color: textColor }]}>{report.accuracyRate}%</Text>
                    </View>
                    <View style={[styles.taskAnalysisRow, { borderBottomColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
                      <MaterialIcons name="warning" size={20} color={colors.primary} />
                      <Text style={[styles.taskAnalysisLabel, { color: subText }]}>Yapılan hata sayısı</Text>
                      <Text style={[styles.taskAnalysisValue, { color: textColor }]}>{report.errorCount}</Text>
                    </View>
                    <View style={[styles.taskAnalysisRow, { borderBottomColor: isDark ? colors.slate[700] : colors.slate[200] }]}>
                      <MaterialIcons name="replay" size={20} color={colors.primary} />
                      <Text style={[styles.taskAnalysisLabel, { color: subText }]}>Deneme sayısı</Text>
                      <Text style={[styles.taskAnalysisValue, { color: textColor }]}>{report.attemptCount}</Text>
                    </View>
                    <View style={styles.taskAnalysisAiBlock}>
                      <Text style={[styles.taskAnalysisAiTitle, { color: textColor }]}>AI ile elde edilen veriler</Text>
                      <Text style={[styles.taskAnalysisAiText, { color: subText }]}>{report.aiInsights}</Text>
                    </View>
                  </ScrollView>
                </>
              );
            })()}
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.pastelPink,
  },
  headerTitle: { fontSize: 22, fontWeight: '700' },
  trophyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary + '25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, flexGrow: 0 },
  topCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  childName: { fontSize: 22, fontWeight: '800' },
  childAge: { fontSize: 15, marginTop: 2 },
  progressCircleWrap: { alignItems: 'center' },
  progressPercent: { fontSize: 28, fontWeight: '800' },
  progressLabel: { fontSize: 12, marginTop: 2 },
  progressBarBg: { height: 10, borderRadius: 5, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 5 },

  unitBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 16,
    marginBottom: 10,
  },
  unitBannerTextWrap: { flex: 1 },
  unitBannerTitle: { fontSize: 12, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
  unitBannerSubtitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginTop: 2 },
  unitBannerIcon: { marginLeft: 12 },
  levelUpBubble: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 24,
  },
  levelUpText: { fontSize: 14, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },

  bigNodeWrap: { alignItems: 'center', marginBottom: 8 },
  bigNodeTouch: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  bigNodeInner: {
    position: 'absolute',
    width: BIG_NODE_SIZE,
    height: BIG_NODE_SIZE,
    borderRadius: BIG_NODE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  arcPathContainer: { position: 'relative', marginTop: -8, marginBottom: 16 },
  decoIconWrap: {
    position: 'absolute',
    zIndex: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  decoIconRight: { left: undefined },
  mascotWrap: {
    position: 'absolute',
    left: 0,
    width: 138,
    height: 224,
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mascotImage: { width: 125, height: 200 },
  arcNodeWrap: { position: 'absolute', width: NODE_SIZE, height: NODE_SIZE, zIndex: 3 },
  arcNodeTouch: { width: NODE_SIZE, height: NODE_SIZE, alignItems: 'center', justifyContent: 'center' },
  greyNode: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    borderRadius: NODE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lockedNode: { opacity: 0.85 },
  lockedLabel: { opacity: 0.75 },
  arcNodeLabel: {
    position: 'absolute',
    paddingHorizontal: 4,
    paddingVertical: 2,
    maxWidth: 110,
    zIndex: 1,
  },
  greyNodeTitle: { fontSize: 10, fontWeight: '600', marginBottom: 2 },
  greyNodeSub: { fontSize: 12, fontWeight: '600', opacity: 0.9 },
  labelBubbleText: { color: '#1D4ED8', fontWeight: '700' },

  reportLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
    paddingVertical: 12,
  },
  reportLinkText: { fontSize: 15, fontWeight: '700' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  taskAnalysisPopup: {
    width: '100%',
    maxWidth: 360,
    maxHeight: '80%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  taskAnalysisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  taskAnalysisTitle: { fontSize: 16, fontWeight: '700', flex: 1 },
  taskAnalysisScroll: { maxHeight: 380, paddingHorizontal: 20, paddingVertical: 12 },
  taskAnalysisRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 10,
  },
  taskAnalysisLabel: { fontSize: 14, flex: 1 },
  taskAnalysisValue: { fontSize: 15, fontWeight: '700' },
  taskAnalysisAiBlock: { paddingVertical: 16, paddingTop: 8 },
  taskAnalysisAiTitle: { fontSize: 14, fontWeight: '700', marginBottom: 8 },
  taskAnalysisAiText: { fontSize: 14, lineHeight: 22 },
});
