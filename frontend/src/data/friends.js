/**
 * Arkadaşlarım sekmesi için mock arkadaş ve mesaj verisi.
 */
export const FRIENDS = [
  { id: 'f1', name: 'Defne Korkmaz', role: 'Mimar • İstanbul', child: 'Deniz, 4 yaş', avatarVariant: 'esmer', image: require('../../assets/images/avatar_pinar.png') },
  { id: 'f2', name: 'Aslı Yıldız', role: 'Hemşire • Ankara', child: 'Ece, 3 yaş', avatarVariant: 'sarisin', image: require('../../assets/images/avatar_canan.png') },
  { id: 'f3', name: 'Ceren Arslan', role: 'Yazılımcı • İzmir', child: 'Arda, 5 yaş', avatarVariant: 'kivircik', image: require('../../assets/images/avatar_ozlem.png') },
];

/** friendId -> [{ fromMe, text, time }] */
export const FRIEND_MESSAGES = {
  f1: [
    { id: 'm1', fromMe: false, text: 'Merhaba! Deniz ile parkta buluşalım mı bu hafta?', time: '09:15' },
    { id: 'm2', fromMe: true, text: 'Merhaba Defne, cumartesi uygundur.', time: '09:32' },
    { id: 'm3', fromMe: false, text: 'Süper, 14:00\'te Beşiktaş parkında olalım.', time: '09:45' },
    { id: 'm4', fromMe: true, text: 'Tamam, görüşürüz 👍', time: '09:50' },
  ],
  f2: [
    { id: 'm1', fromMe: true, text: 'Ece nasıl, kreşe alıştı mı?', time: 'Dün 18:20' },
    { id: 'm2', fromMe: false, text: 'Evet, ilk hafta zordu ama şimdi çok seviyor.', time: 'Dün 19:05' },
    { id: 'm3', fromMe: false, text: 'Sizin Osman da aynı kreşe gelebilir mi acaba?', time: 'Dün 19:06' },
  ],
  f3: [
    { id: 'm1', fromMe: false, text: 'Merhaba! Yazılımcı anneler buluşmasına gelir misin?', time: 'Paz 11:00' },
    { id: 'm2', fromMe: true, text: 'Evet, tarih ve yer nedir?', time: 'Paz 11:22' },
    { id: 'm3', fromMe: false, text: 'Bu pazar 15:00, Kadıköy\'de bir kafe.', time: 'Paz 11:25' },
    { id: 'm4', fromMe: true, text: 'Harika, orada olacağım.', time: 'Paz 11:30' },
  ],
};

export function getFriendById(id) {
  return FRIENDS.find((f) => f.id === id) || null;
}

export function getMessagesWithFriend(friendId) {
  return FRIEND_MESSAGES[friendId] || [];
}

export function getLastMessage(friendId) {
  const msgs = getMessagesWithFriend(friendId);
  return msgs.length > 0 ? msgs[msgs.length - 1] : null;
}

