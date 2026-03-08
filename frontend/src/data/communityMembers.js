/**
 * Topluluk üyeleri: her topluluk için örnek üye listesi.
 */
export const COMMUNITY_MEMBERS = {
  'garanti-bbva': [
    { id: 'm1', name: 'Ayşe K.', role: 'İK Uzmanı' },
    { id: 'm2', name: 'Fatma D.', role: 'Muhasebe' },
    { id: 'm3', name: 'Zeynep M.', role: 'Yazılım' },
    { id: 'm4', name: 'Elif T.', role: 'Pazarlama' },
    { id: 'm5', name: 'Deniz Y.', role: 'İnsan Kaynakları' },
    { id: 'm6', name: 'Seda Ö.', role: 'Finans' },
  ],
  'yazilimci': [
    { id: 'm7', name: 'Canan Y.', role: 'Frontend Geliştirici' },
    { id: 'm8', name: 'Merve A.', role: 'Backend Geliştirici' },
    { id: 'm9', name: 'Pınar L.', role: 'Full Stack' },
    { id: 'm10', name: 'Ece K.', role: 'DevOps' },
    { id: 'm11', name: 'Aslı D.', role: 'Mobile Geliştirici' },
  ],
  'besiktas': [
    { id: 'm12', name: 'Ceren S.', role: 'Beşiktaş' },
    { id: 'm13', name: 'Berk T.', role: 'Beşiktaş' },
    { id: 'm14', name: 'Defne A.', role: 'Beşiktaş' },
    { id: 'm15', name: 'Selin D.', role: 'Beşiktaş' },
  ],
  'techstars': [
    { id: 'm16', name: 'Gamze Ö.', role: 'Girişimci' },
    { id: 'm17', name: 'Emre K.', role: 'Mentor' },
    { id: 'm18', name: 'Özlem S.', role: 'Girişimci' },
  ],
  'anne-adaylari': [
    { id: 'm19', name: 'Derya Y.', role: 'Anne adayı' },
    { id: 'm20', name: 'İrem N.', role: 'Anne adayı' },
  ],
  'aselsan': [
    { id: 'm21', name: 'Hülya K.', role: 'Mühendis' },
    { id: 'm22', name: 'Tuğba A.', role: 'Proje Yöneticisi' },
  ],
  'pm-anneleri': [
    { id: 'm23', name: 'Melis P.', role: 'Product Manager' },
    { id: 'm24', name: 'Gülşen T.', role: 'PM' },
  ],
  'beyoglu': [
    { id: 'm25', name: 'Nazlı B.', role: 'Beyoğlu' },
    { id: 'm26', name: 'Yasemin K.', role: 'Beyoğlu' },
  ],
};

export function getMembersByCommunityId(communityId) {
  return COMMUNITY_MEMBERS[communityId] || [
    { id: 'd1', name: 'Üye 1', role: 'Üye' },
    { id: 'd2', name: 'Üye 2', role: 'Üye' },
  ];
}
