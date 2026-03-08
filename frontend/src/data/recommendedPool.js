/**
 * Sizin için önerilen anneler havuzu. "Yenile" ile 3'er farklı anne gösterilir.
 * avatarVariant: kadın simgeleri – esmer, sarışın, kıvırcık, siyah, kumral vb. hepsi farklı.
 */
export const RECOMMENDED_POOL = [
  { id: '1', name: 'Merve Aktaş', role: 'Mimar • İstanbul', match: 92, child: 'Deniz, 4 yaş', trait: 'Hayal gücü yüksek ve meraklı', avatarVariant: 'esmer', image: require('../../assets/images/avatar_merve.png') },
  { id: '2', name: 'Canan Özkan', role: 'Hemşire • Ankara', match: 88, child: 'Ece, 3 yaş', trait: 'Sakin ve gözlemci', avatarVariant: 'sarisin', image: require('../../assets/images/avatar_canan.png') },
  { id: '3', name: 'Özlem Şahin', role: 'Yazılımcı • İzmir', match: 85, child: 'Arda, 5 yaş', trait: 'Enerjik ve problem çözücü', avatarVariant: 'kivircik', image: require('../../assets/images/avatar_ozlem.png') },
  { id: '4', name: 'Pınar Yıldırım', role: 'Öğretmen • İzmir', match: 90, child: 'Berk, 5 yaş', trait: 'Meraklı', avatarVariant: 'siyah', image: require('../../assets/images/avatar_pinar.png') },
  { id: '5', name: 'Seda Çelik', role: 'Doktor • Ankara', match: 87, child: 'Ela, 4 yaş', trait: 'Sosyal', avatarVariant: 'kumral', image: require('../../assets/images/avatar_seda.png') },
  { id: '6', name: 'Burcu Aydın', role: 'Mühendis • İstanbul', match: 91, child: 'Can, 4 yaş', trait: 'Yaratıcı', avatarVariant: 'koyu', image: require('../../assets/images/avatar_burcu.png') },
  { id: '7', name: 'Derya Koç', role: 'Avukat • Ankara', match: 84, child: 'Ege, 6 yaş', trait: 'Düzenli', avatarVariant: 'acik', image: require('../../assets/images/avatar_derya.png') },
  { id: '8', name: 'Filiz Demir', role: 'Tasarımcı • İzmir', match: 89, child: 'Ada, 3 yaş', trait: 'Sanatsever', avatarVariant: 'gri', image: require('../../assets/images/avatar_merve.png') },
  { id: '9', name: 'Gamze Öztürk', role: 'Psikolog • İstanbul', match: 86, child: 'Ece, 5 yaş', trait: 'Empatik', avatarVariant: 'pembe', image: require('../../assets/images/avatar_seda.png') },
];

/** Havuzdan, verilen id'ler hariç 3 rastgele seç */
export function pickThreeRecommendations(excludeIds = []) {
  const available = RECOMMENDED_POOL.filter((p) => !excludeIds.includes(p.id));
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3).map((p) => p.id);
}
