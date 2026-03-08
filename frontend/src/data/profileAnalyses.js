/**
 * Çocuk hakkında analizler: her biri toplam skor + oyunların yüzdesel etkileri.
 * gameEffects: her oyunun bu analize katkısı (+ veya - puan).
 */
export const PROFILE_ANALYSES = [
  {
    id: 'a1',
    name: 'Dikkat',
    gameSlug: 'meyve-avcisi',
    gameTitle: 'Meyve Avcısı',
    percent: 72,
    gameEffects: [
      { gameTitle: 'Meyve Avcısı', effect: 22 },
      { gameTitle: 'Kayıp Eşya', effect: 18 },
      { gameTitle: 'Yönü Göster', effect: 12 },
      { gameTitle: 'Düşen Yıldız', effect: -5 },
    ],
  },
  {
    id: 'a2',
    name: 'Hafıza',
    gameSlug: 'sihirli-ayna',
    gameTitle: 'Sihirli Ayna',
    percent: 68,
    gameEffects: [
      { gameTitle: 'Sihirli Ayna', effect: 28 },
      { gameTitle: 'Ateşböceği Dansı', effect: 15 },
      { gameTitle: 'Vagonları Diz', effect: 8 },
      { gameTitle: 'Nesi Farklı', effect: -3 },
    ],
  },
  {
    id: 'a3',
    name: 'Karar verme',
    gameSlug: 'yonu-goster',
    gameTitle: 'Yönü Göster',
    percent: 65,
    gameEffects: [
      { gameTitle: 'Yönü Göster', effect: 20 },
      { gameTitle: 'Gizli Kural', effect: 14 },
      { gameTitle: 'Sihirli Şekiller', effect: 6 },
      { gameTitle: 'Gece ve Gündüz', effect: -8 },
    ],
  },
  {
    id: 'a4',
    name: 'Dürtü kontrolü',
    gameSlug: 'sabirli-kedi',
    gameTitle: 'Sabırlı Kedi',
    percent: 70,
    gameEffects: [
      { gameTitle: 'Sabırlı Kedi', effect: 25 },
      { gameTitle: 'Meyve Avcısı', effect: 12 },
      { gameTitle: 'Sonsuz Koşu', effect: 10 },
      { gameTitle: 'Sualtı Kurtarma', effect: -7 },
    ],
  },
  {
    id: 'a5',
    name: 'İşlem hızı',
    gameSlug: 'dusen-yildiz',
    gameTitle: 'Düşen Yıldız',
    percent: 78,
    gameEffects: [
      { gameTitle: 'Düşen Yıldız', effect: 30 },
      { gameTitle: 'Yönü Göster', effect: 8 },
      { gameTitle: 'Ters Yön', effect: 5 },
      { gameTitle: 'Kayıp Eşya', effect: -4 },
    ],
  },
  {
    id: 'a6',
    name: 'Seçici dikkat',
    gameSlug: 'kayip-esya',
    gameTitle: 'Kayıp Eşya',
    percent: 74,
    gameEffects: [
      { gameTitle: 'Kayıp Eşya', effect: 26 },
      { gameTitle: 'Meyve Avcısı', effect: 14 },
      { gameTitle: 'Büyük Orman Küçük Ağaç', effect: 9 },
      { gameTitle: 'Düşen Yıldız', effect: -6 },
    ],
  },
  {
    id: 'a7',
    name: 'Çalışma belleği',
    gameSlug: 'atesbocegi-dansi',
    gameTitle: 'Ateşböceği Dansı',
    percent: 66,
    gameEffects: [
      { gameTitle: 'Ateşböceği Dansı', effect: 24 },
      { gameTitle: 'Sihirli Ayna', effect: 12 },
      { gameTitle: 'Nesi Farklı', effect: 7 },
      { gameTitle: 'Vagonları Diz', effect: -5 },
    ],
  },
  {
    id: 'a8',
    name: 'Bilişsel esneklik',
    gameSlug: 'sihirli-sekiller',
    gameTitle: 'Sihirli Şekiller',
    percent: 62,
    gameEffects: [
      { gameTitle: 'Sihirli Şekiller', effect: 20 },
      { gameTitle: 'Gece ve Gündüz', effect: 11 },
      { gameTitle: 'Yıldız Rotası', effect: 6 },
      { gameTitle: 'Gizli Kural', effect: -9 },
    ],
  },
];

/** Gelişim raporu: uzun teknik klinik paragraf */
export const DEVELOPMENT_REPORT_PARAGRAPH = `Bu gelişim değerlendirmesi, 4-8 yaş aralığındaki çocuklara yönelik nöropsikolojik tarama protokollerine (Go/No-Go, Görsel Arama, Flanker, Gecikmeli Ödül, Basit Reaksiyon Süresi, Corsi Blokları, Gecikmeli Eşleme, Simon Etkisi, N-Back, Boyutsal Kart Sıralama, Gece-Gündüz Stroop, Trail Making, Navon Şekilleri, Wisconsin Kart Eşleme ve benzeri standart bataryalar) dayalı olarak uygulanan dijital oyun tabanlı ölçümlerden türetilmiştir. Çocuğun dikkat süresi, tepki inhibisyonu, çalışma belleği kapasitesi, görsel-mekânsal işlemleme, bilişsel esneklik ve duygu-düzenleme ile ilgili davranışsal çıktıları, yaş normları ve gelişimsel basamaklar referans alınarak yorumlanmıştır. Elde edilen puanlar, güçlü yönler (yaratıcı düşünme, görsel öğrenme, sosyal uyum) ve gelişime açık alanlar (dikkat süresini artırma, kural değişimine uyum) bağlamında raporlanmış olup, önerilen aktiviteler (hafıza kartları, sıra takip oyunları, duygu hikayeleri) aile danışmanlığı rehberi ile desteklenmektedir. Bu rapor tanı koyucu nitelikte olmayıp, gelişimsel takip ve erken müdahale önerileri için kullanılmalıdır.`;
