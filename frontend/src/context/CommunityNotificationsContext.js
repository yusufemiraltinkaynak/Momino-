import React, { createContext, useContext, useState, useCallback } from 'react';

const CommunityNotificationsContext = createContext(null);

/** Gelen bağlantı istekleri (bizi eklemek isteyen anneler) - demo için 2 profil; kadın simgeleri */
const INITIAL_PENDING = [
  { id: 'req-1', name: 'Pınar Yıldırım', role: 'Öğretmen • İzmir', child: 'Berk, 5 yaş', trait: 'Meraklı', match: 90, avatarVariant: 'siyah' },
  { id: 'req-2', name: 'Seda Çelik', role: 'Doktor • Ankara', child: 'Ela, 4 yaş', trait: 'Sosyal', match: 87, avatarVariant: 'kumral' },
];

export function CommunityNotificationsProvider({ children }) {
  const [pendingConnectionRequests, setPendingConnectionRequests] = useState(INITIAL_PENDING);
  const [acceptedFriends, setAcceptedFriends] = useState([]);
  const [unreadByFriendId, setUnreadByFriendId] = useState({ f1: true, f2: true });

  const acceptRequest = useCallback((profile) => {
    const newId = `acc-${Date.now()}`;
    setAcceptedFriends((prev) => [
      ...prev,
      { id: newId, name: profile.name, role: profile.role, child: profile.child, avatarVariant: profile.avatarVariant || 'esmer' },
    ]);
    setPendingConnectionRequests((prev) => prev.filter((p) => p.id !== profile.id));
  }, []);

  const markAsRead = useCallback((friendId) => {
    setUnreadByFriendId((prev) => ({ ...prev, [friendId]: false }));
  }, []);

  const getUnreadFriendIds = useCallback(() => {
    return Object.entries(unreadByFriendId)
      .filter(([, v]) => v)
      .map(([id]) => id);
  }, [unreadByFriendId]);

  return (
    <CommunityNotificationsContext.Provider
      value={{
        pendingConnectionRequests,
        acceptedFriends,
        unreadByFriendId,
        acceptRequest,
        markAsRead,
        getUnreadFriendIds,
      }}
    >
      {children}
    </CommunityNotificationsContext.Provider>
  );
}

export function useCommunityNotifications() {
  const ctx = useContext(CommunityNotificationsContext);
  return (
    ctx || {
      pendingConnectionRequests: [],
      acceptedFriends: [],
      unreadByFriendId: {},
      acceptRequest: () => {},
      markAsRead: () => {},
      getUnreadFriendIds: () => [],
    }
  );
}
