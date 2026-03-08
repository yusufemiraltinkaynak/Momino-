/**
 * Her topluluk için örnek gönderi duvarı içeriği.
 * Gönderiler: park/aktivite tavsiyeleri, taktik önerileri vb.
 */
export const INITIAL_COMMUNITY_POSTS = {
  'garanti-bbva': [
    { id: 'gb1', authorName: 'Elif T.', text: 'Oğlumla Maçka Demokrasi Parkı\'na gittik, çok güzel oyun alanı var. Özellikle 4-6 yaş için kaydıraklar süper. Tavsiye ederim! 🌳', date: '6 Mar' },
    { id: 'gb2', authorName: 'Seda K.', text: 'Evden çalışırken çocuğu oyalama taktiği: 20 dk çalış – 10 dk birlikte oyun. Pomodoro gibi uyguladım, işe yarıyor.', date: '5 Mar' },
    { id: 'gb3', authorName: 'Merve A.', text: 'Kadıköy Moda sahilinde sabah yürüyüşü yapıyoruz. Çocuklar taş topluyor, ben kahve içiyorum. Hem hareket hem temiz hava.', date: '4 Mar' },
  ],
  'yazilimci': [
    { id: 'yz1', authorName: 'Deniz Y.', text: 'Çocuğa ekran süresi için basit bir "kod tamamlanınca tablet" kuralı koydum. Kendi dilimizle konuşunca daha iyi anlıyor 😄', date: '6 Mar' },
    { id: 'yz2', authorName: 'Ceren D.', text: 'Bu hafta sonu İstanbul Oyuncak Müzesi\'ne gideceğiz. Programlı gezi yapınca hem ben hem oğlum keyif alıyor. Bilen var mı, kalabalık mı?', date: '5 Mar' },
    { id: 'yz3', authorName: 'Aslı P.', text: 'Uyku rutini taktiği: Her akşam aynı saatte "kod adı: uyku" diyoruz. Çocuk artık şakadan anlıyor ve yatağa geçiş kolaylaştı.', date: '3 Mar' },
  ],
  'besiktas': [
    { id: 'bs1', authorName: 'Zeynep O.', text: 'Beşiktaş Abbasağa Parkı çok düzenli, wc ve kafe var. Oğlumla hafta içi sabah gidiyoruz, kalabalık olmuyor.', date: '6 Mar' },
    { id: 'bs2', authorName: 'Ayşe N.', text: 'Parkta tanıştığımız annelerle dönüşümlü çay/oyun grubu yapıyoruz. Hem sosyalleşiyoruz hem çocuklar birbirini görüyor. Öneririm!', date: '4 Mar' },
    { id: 'bs3', authorName: 'Fatma S.', text: 'Kreş seçerken baktığımız kriterleri paylaşayım: bahçe, uyku odası hijyeni, öğretmen sıcaklığı. Başka ekleyen var mı?', date: '2 Mar' },
  ],
  'techstars': [
    { id: 'ts1', authorName: 'Canan L.', text: 'Startup annesi olarak zaman yönetimi: Sabah 6\'da kalkıp 1 saat kendime, sonra çocuk uyanmadan işe başlıyorum. Erken uyku şart.', date: '5 Mar' },
    { id: 'ts2', authorName: 'Defne R.', text: 'Çocuğuma "deney yapalım" diyerek mutfakta basit karışımlar yaptırıyorum. Bilim değil belki ama merakını körüklüyor.', date: '4 Mar' },
  ],
  'anne-adaylari': [
    { id: 'aa1', authorName: 'Buse K.', text: 'Doğum çantası listesi paylaşayım: Bebek body, bez, emzirme örtüsü, sizin için rahat pijama. Eksik kalan var mı?', date: '6 Mar' },
    { id: 'aa2', authorName: 'Ece M.', text: 'Hamile yogasına başladım, nefes egzersizleri doğum için çok faydalı diyorlar. Deneyen oldu mu?', date: '5 Mar' },
  ],
  'aselsan': [
    { id: 'as1', authorName: 'Gamze A.', text: 'Ankara\'da çocuk dostu kafe önerisi: Tunalı\'daki X kafe bahçeli, çocuk menüsü var. Hafta sonu gideceğiz.', date: '5 Mar' },
    { id: 'as2', authorName: 'Özlem D.', text: 'İş-çocuk dengesi için evden çalışma günlerinde odama "çalışıyorum" tabelası astım. 5 yaşındaki anlıyor, kapıyı çalmıyor artık 😊', date: '4 Mar' },
  ],
  'pm-anneleri': [
    { id: 'pm1', authorName: 'İrem T.', text: 'Çocukla "sprint" yapıyorum: 15 dk oyun, 15 dk ben iş. Retro yok ama işe yarıyor.', date: '6 Mar' },
    { id: 'pm2', authorName: 'Selma Y.', text: 'Kreşe alışma sürecinde aşamalı bırakma taktiği: 1. hafta 1 saat, 2. hafta 2 saat. Deneyen oldu mu?', date: '3 Mar' },
  ],
  'beyoglu': [
    { id: 'by1', authorName: 'Leyla C.', text: 'Beyoğlu\'nda çocukla gidilebilecek sakin mekan: Asmalımescit\'te bir kitap kafe var, köşede oyun alanı da mevcut.', date: '5 Mar' },
    { id: 'by2', authorName: 'Pelin S.', text: 'Taksim Gezi Parkı hafta içi sakin. Akşamüzeri güneş batmadan gidince hem güvenli hem keyifli.', date: '4 Mar' },
  ],
};

export function getInitialPostsForCommunity(communityId) {
  return INITIAL_COMMUNITY_POSTS[communityId] || [];
}
