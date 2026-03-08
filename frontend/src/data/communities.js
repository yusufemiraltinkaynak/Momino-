/**
 * Ana sayfadaki 4 topluluk + Tümünü Gör'deki topluluklar.
 * isCompany: true ise katılmak için kod gerekir; logoları kullanılır.
 * icon: MaterialIcons adı (şirket: logo görünümü, diğerleri: topluluk simgesi).
 * logoUrl: şirket toplulukları için opsiyonel logo görseli (yoksa icon kullanılır).
 */
export const MAIN_GROUPS = [
  { id: 'garanti-bbva', name: 'Garanti BBVA Anneleri', isCompany: true, joinCode: 'GARANTI24', icon: 'account-balance' },
  { id: 'yazilimci', name: 'Yazılımcı Anneler', isCompany: false, icon: 'code' },
  { id: 'besiktas', name: 'Beşiktaş Anneleri', isCompany: false, icon: 'location-on' },
  { id: 'techstars', name: 'Techstars Anneleri', isCompany: true, joinCode: 'TECHSTARS24', icon: 'rocket-launch' },
];

export const ALL_COMMUNITIES = [
  { id: 'anne-adaylari', name: 'Anne Adayları', isCompany: false, icon: 'child-care' },
  { id: 'aselsan', name: 'Aselsan Anneleri', isCompany: true, joinCode: 'ASELSAN24', icon: 'precision-manufacturing' },
  { id: 'pm-anneleri', name: 'Product Manager Anneleri', isCompany: false, icon: 'assignment' },
  { id: 'beyoglu', name: 'Beyoğlu Anneleri', isCompany: false, icon: 'place' },
];

export function getAllCommunities() {
  return [...MAIN_GROUPS, ...ALL_COMMUNITIES];
}

export function getCommunityById(id) {
  return getAllCommunities().find((c) => c.id === id) || null;
}

export function getJoinedCommunities(joinedIds) {
  return getAllCommunities().filter((c) => joinedIds.includes(c.id));
}
