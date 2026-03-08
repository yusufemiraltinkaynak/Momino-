/**
 * 4-7 yaş yol haritası oyunları. Her yaş: tema, açıklama ve oyun listesi.
 */
export const AGES = [4, 5, 6, 7];

export const GAMES_BY_AGE = {
  4: {
    title: '4 Yaş',
    theme: 'Temel Dikkat, Dürtü Kontrolü ve Algı',
    description: 'Bu yaş grubunda amaç çocuğun dikkatini sürdürebilme, dürtülerini kontrol edebilme ve temel algısal becerilerini ölçmektir.',
    icon: 'apple',
    games: [
      {
        slug: 'meyve-avcisi',
        title: 'Meyve Avcısı',
        subtitle: 'Dur-Kalk Mekaniği',
        aim: 'Ekrana düşen meyveleri tıklamak, ancak çürük meyve geldiğinde tıklamayı durdurmak.',
        measured: 'dürtü kontrolü, tepki inhibisyonu',
        academic: 'Go/No-Go Task, Children’s Continuous Performance Task',
      },
      {
        slug: 'kayip-esya',
        title: 'Kayıp Eşya',
        subtitle: 'Görsel Arama',
        aim: 'Karmaşık oyuncak kutusu görseli içinde sadece belirli renkteki topu bulmak.',
        measured: 'seçici dikkat',
        academic: 'Visual Search Paradigm, Feature Integration Theory',
      },
      {
        slug: 'yonu-goster',
        title: 'Yönü Göster',
        subtitle: 'Çeldirici Engelleme',
        aim: 'Ortadaki balığın yüzdüğü yöne kaydırmak, çevredeki balıkların dikkat dağıtmasına rağmen doğru yönü seçmek.',
        measured: 'çeldiricileri bastırma, odaklanma',
        academic: 'Flanker Task',
      },
      {
        slug: 'sabirli-kedi',
        title: 'Sabırlı Kedi',
        subtitle: 'Ödül Geciktirme',
        aim: 'Mamayı hemen verirse az puan, beklerse daha fazla puan kazanmak.',
        measured: 'sabır, hazzı erteleme',
        academic: 'Delay of Gratification (Marshmallow Test)',
      },
      {
        slug: 'dusen-yildiz',
        title: 'Düşen Yıldız',
        subtitle: 'Reaksiyon Süresi',
        aim: 'Yıldız göründüğü anda butona basmak.',
        measured: 'işlem hızı, basit reaksiyon süresi',
        academic: 'Simple Reaction Time Paradigm',
      },
      {
        slug: 'birlikte-hayal-edelim',
        title: 'Birlikte Hayal Edelim',
        subtitle: 'Duygu Senaryosu',
        aim: 'Anne ile birlikte günlük duygusal senaryolar hakkında konuşmak.',
        measured: 'duygu ifade etme, empati',
        academic: 'duygusal gelişim modelleri ve ebeveyn-çocuk diyalog analizi',
      },
      {
        slug: 'esyam-nerede',
        title: 'Eşyam Nerede',
        subtitle: 'Topolojik Algı',
        aim: 'Nesneleri doğru konumlara yerleştirmek.',
        measured: 'mekânsal kavramlar, yönerge takibi',
        academic: 'erken çocukluk mekânsal algı çalışmaları',
      },
    ],
  },
  5: {
    title: '5 Yaş',
    theme: 'Çalışma Belleği ve Görsel-Mekânsal Algı',
    description: 'Bu yaşta çocuklar bilgiyi kısa süreli bellekte tutma ve sırayla kullanma becerilerini geliştirmeye başlar.',
    icon: 'psychology',
    games: [
      {
        slug: 'atesbocegi-dansi',
        title: 'Ateşböceği Dansı',
        subtitle: 'Sıra Takibi',
        aim: 'Yapraklara sırayla konan ateşböceklerinin rotasını tekrar etmek.',
        measured: 'görsel-mekânsal çalışma belleği',
        academic: 'Corsi Block-Tapping Test',
      },
      {
        slug: 'sihirli-ayna',
        title: 'Sihirli Ayna',
        subtitle: 'Görsel Bellek',
        aim: 'Kısa süreli gösterilen şeklin aynısını seçmek.',
        measured: 'kısa süreli görsel bellek',
        academic: 'Delayed Match-to-Sample',
      },
      {
        slug: 'ters-yon',
        title: 'Ters Yön',
        subtitle: 'Uzamsal Çatışma',
        aim: 'Solda çıkan nesne için sağ butona basmak ve tam tersi.',
        measured: 'uzamsal inhibisyon',
        academic: 'Simon Effect',
      },
      {
        slug: 'nesi-farkli',
        title: 'Nesi Farklı',
        subtitle: '1-Back Görevi',
        aim: 'Ekrandaki görsel bir öncekiyle aynıysa tepki vermek.',
        measured: 'çalışma belleği güncelleme',
        academic: 'N-Back Task',
      },
      {
        slug: 'vagonlari-diz',
        title: 'Vagonları Diz',
        subtitle: 'Sıralı Bellek',
        aim: 'Nesneleri doğru sırayla dizmek.',
        measured: 'sıralı bellek kapasitesi',
        academic: 'Working Memory Model (Baddeley)',
      },
      {
        slug: 'sualti-kurtarma',
        title: 'Sualtı Kurtarma Ekibi',
        subtitle: 'Dikkat ve Dürtü',
        aim: 'Balıkları kurtarmak, köpekbalıklarına tıklamamak.',
        measured: 'dikkat süresi, dürtüsellik',
        academic: 'dikkat tarama görevleri',
      },
    ],
  },
  6: {
    title: '6 Yaş',
    theme: 'Bilişsel Esneklik ve Dürtü Kontrolü',
    description: 'Bu yaş grubunda çocukların kuralları değiştirme, yeni kurallara uyum sağlama ve çatışmayı çözme becerileri ölçülür.',
    icon: 'auto-awesome',
    games: [
      {
        slug: 'sihirli-sekiller',
        title: 'Sihirli Şekiller',
        subtitle: 'Kural Değişimi',
        aim: 'Önce kırmızı nesneleri toplamak, sonra kural değişince kareleri toplamak.',
        measured: 'bilişsel esneklik',
        academic: 'Dimensional Change Card Sort',
      },
      {
        slug: 'gece-ve-gunduz',
        title: 'Gece ve Gündüz',
        subtitle: 'Stroop Uyarlaması',
        aim: 'Güneş çıkınca "gece", ay çıkınca "gündüz" butonuna basmak.',
        measured: 'çatışma çözme, inhibisyon',
        academic: 'Day/Night Stroop Task',
      },
      {
        slug: 'yildiz-rotasi',
        title: 'Yıldız Rotası',
        subtitle: 'Görev Geçişi',
        aim: '1-A-2-B gibi sıralarla noktaları birleştirmek.',
        measured: 'task switching',
        academic: 'Trail Making Test',
      },
      {
        slug: 'buyuk-orman-kucuk-agac',
        title: 'Büyük Orman Küçük Ağaç',
        subtitle: 'Bütünsel Algı',
        aim: 'Küçük şekillerden oluşan büyük şekli tanımlamak.',
        measured: 'global-local işlemleme',
        academic: 'Navon Figures',
      },
      {
        slug: 'gizli-kural',
        title: 'Gizli Kural',
        subtitle: 'Hipotez Testi',
        aim: 'Sistemin gizli kuralını deneme-yanılma ile keşfetmek.',
        measured: 'tümevarım ve kural çıkarma',
        academic: 'Wisconsin Card Sorting Test',
      },
      {
        slug: 'sonsuz-kosu',
        title: 'Sonsuz Koşu – Kırmızı Işıkta Dur',
        subtitle: 'Dürtü Kontrolü',
        aim: 'Karakter koşarken kırmızı ışıkta durmak.',
        measured: 'dürtü kontrolü, sabretme',
        academic: null,
      },
      {
        slug: 'uzay-hafizasi',
        title: 'Uzay Hafızası',
        subtitle: 'Eşleştirme',
        aim: 'Açılıp kapanan kartları eşleştirmek.',
        measured: 'çalışma belleği',
        academic: null,
      },
    ],
  },
  7: {
    title: '7 Yaş',
    theme: 'Planlama ve Stratejik Düşünme',
    description: 'Bu yaşta çocukların problem çözme ve çok adımlı planlama becerileri gelişmeye başlar.',
    icon: 'architecture',
    games: [
      {
        slug: 'kule-mimari',
        title: 'Kule Mimarı',
        subtitle: 'Planlama',
        aim: 'Blokları minimum hamleyle hedef dizilime getirmek.',
        measured: 'ileriye dönük planlama',
        academic: 'Tower of London',
      },
      {
        slug: 'eksik-parca',
        title: 'Eksik Parça',
        subtitle: 'Desen Dizisi',
        aim: 'Desen dizisinde eksik parçayı bulmak.',
        measured: 'akıcı zeka',
        academic: 'Raven Progressive Matrices',
      },
      {
        slug: 'en-kisa-yol',
        title: 'En Kısa Yol',
        subtitle: 'Labirent',
        aim: 'Labirentte en verimli rotayı çizmek.',
        measured: 'stratejik düşünme',
        academic: 'Porteus Maze Test',
      },
      {
        slug: 'cantaya-sigdir',
        title: 'Çantaya Sığdır',
        subtitle: 'Optimizasyon',
        aim: 'Sınırlı kapasiteye en önemli eşyaları yerleştirmek.',
        measured: 'optimizasyon ve karar verme',
        academic: 'Knapsack problem',
      },
      {
        slug: 'dedektif',
        title: 'Dedektif',
        subtitle: 'Analitik Düşünme',
        aim: 'Verilen ipuçlarıyla suçluyu eleme yöntemiyle bulmak.',
        measured: 'analitik düşünme',
        academic: 'Concept Attainment',
      },
      {
        slug: 'robot-dedektifi',
        title: 'Robot Dedektifi',
        subtitle: 'Seçici Dikkat',
        aim: 'Belirli özelliklere sahip robotları bulmak.',
        measured: 'seçici dikkat, hata analizi',
        academic: null,
      },
    ],
  },
};

/** Yol haritası: her yaş için ilk 4 oyun (baloncuklar) */
export function getRoadmapItems() {
  const items = [];
  AGES.forEach((age) => {
    const data = GAMES_BY_AGE[age];
    data.games.slice(0, 4).forEach((game) => {
      items.push({ ...game, age, ageTitle: data.title });
    });
  });
  return items;
}

/** Tüm oyunları slug ile bul */
export function getGameBySlug(slug) {
  for (const age of AGES) {
    const game = GAMES_BY_AGE[age].games.find((g) => g.slug === slug);
    if (game) return { ...game, age };
  }
  return null;
}
