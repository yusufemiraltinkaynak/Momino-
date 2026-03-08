/**
 * Öneri kartları: kategoriye göre filtrelenir (Pedagog, Kreş, Psikolog vb.).
 * Her öğe: detay metni ve kullanıcı yorumları.
 */
export const CATEGORIES = ['Tümü', 'Pedagog', 'Kreş', 'Sanat', 'Spor', 'Teknoloji / Bilim'];

export const RECS = [
  { id: '1', title: 'Parlak Sanat Atölyesi', category: 'Sanat', image: require('../../assets/images/rec_sanat.png'), desc: 'Yaratıcı çocuklar için resim ve el işi.', location: 'Kadıköy, İstanbul', rating: 4.9, online: false, details: '4-8 yaş grubuna özel atölye. Hafta sonu ve hafta içi gruplar. Malzemeler dahil. Deneyimli eğitmenler.', reviews: [{ user: 'Elif K.', rating: 5, text: 'Çocuğum çok keyif alıyor, her cumartesi gelmek istiyor.', date: '2 Mar' }, { user: 'Selin D.', rating: 4.5, text: 'Temiz ve güvenli bir ortam, tavsiye ederim.', date: '28 Şub' }] },
  { id: '2', title: 'Küçük Yazılımcılar', category: 'Teknoloji / Bilim', image: require('../../assets/images/rec_yazilim.png'), desc: 'Mantık ve problem çözme odaklı atölye.', location: 'Beşiktaş, İstanbul', rating: 4.8, online: true, details: 'Scratch ve basit kodlama. 5-8 yaş. Online veya yüz yüze seçenekleri var.', reviews: [{ user: 'Ayşe M.', rating: 5, text: 'Oğlum kodlamaya burada başladı, çok memnunuz.', date: '1 Mar' }, { user: 'Zeynep T.', rating: 4, text: 'İçerik iyi, bazen bağlantı sorunu oldu.', date: '25 Şub' }] },
  { id: '3', title: 'Güneş Montessori', category: 'Kreş', image: require('../../assets/images/rec_montessori.png'), desc: 'Sosyal gelişim için destekleyici ortam.', location: 'Çankaya, Ankara', rating: 5.0, online: false, details: 'Montessori eğitimi. 3-6 yaş. Tam gün / yarım gün. Bahçe ve atölye alanları.', reviews: [{ user: 'Canan Y.', rating: 5, text: 'En iyi kreş deneyimimiz, öğretmenler çok ilgili.', date: '3 Mar' }, { user: 'Merve A.', rating: 5, text: 'Kızım çok mutlu, her sabah koşarak gidiyor.', date: '20 Şub' }] },
  { id: '5', title: 'Uzm. Pdr. Mehmet K.', category: 'Pedagog', image: require('../../assets/images/rec_pedagog_mehmet.png'), desc: 'Okul öncesi dönemde davranış ve öğrenme desteği.', location: 'Kadıköy, İstanbul', rating: 4.8, online: false, details: '4-8 yaş pedagog desteği. Bireysel seanslar. Aile görüşmeleri dahil.', reviews: [{ user: 'Aslı D.', rating: 5, text: 'Oğlumun dikkat sorununda çok yardımcı oldu.', date: '1 Mar' }, { user: 'Ceren S.', rating: 4.5, text: 'Samimi ve güvenilir, randevu almak kolay.', date: '22 Şub' }] },
  { id: '7', title: 'Minik Adımlar Kreşi', category: 'Kreş', image: require('../../assets/images/rec_kres.png'), desc: 'Sevgi dolu ve güvenli kreş ortamı.', location: 'Üsküdar, İstanbul', rating: 4.8, online: false, details: '2-6 yaş. Oyun odaklı program. Yemek ve uyku düzeni.', reviews: [{ user: 'Defne A.', rating: 5, text: 'Personel çok sıcak, çocuğum çok sevdi.', date: '25 Şub' }] },
  { id: '8', title: 'Yıldız Spor Kulübü', category: 'Spor', image: require('../../assets/images/rec_spor.png'), desc: 'Çocuklar için jimnastik ve movement atölyeleri.', location: 'Beşiktaş, İstanbul', rating: 4.6, online: false, details: '4-8 yaş jimnastik ve koordinasyon. Haftada 2 seans.', reviews: [{ user: 'Berk T.', rating: 4.5, text: 'Enerjisini atmak için ideal.', date: '20 Şub' }] },
  { id: '9', title: 'Pedagog Desteği – Öğr. Gör. Emine S.', category: 'Pedagog', image: require('../../assets/images/rec_pedagog_emine.png'), desc: 'Okul olgunluğu ve erken okuma-yazma desteği.', location: 'Ankara', rating: 4.9, online: true, details: '5-7 yaş okul olgunluğu değerlendirmesi. Online görüşme.', reviews: [{ user: 'Ece K.', rating: 5, text: 'Çok detaylı rapor verdi, çok memnun kaldık.', date: '1 Mar' }] },
];

export function getRecById(id) {
  return RECS.find((r) => r.id === id) || null;
}

export function getRecsByCategory(activeCategoryIndex, categories = CATEGORIES) {
  if (activeCategoryIndex === 0) return RECS; // Tümü
  const cat = categories[activeCategoryIndex];
  return RECS.filter((r) => r.category === cat);
}
