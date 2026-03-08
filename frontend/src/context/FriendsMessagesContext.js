import React, { createContext, useContext, useState, useCallback } from 'react';

const FriendsMessagesContext = createContext(null);

export function FriendsMessagesProvider({ children }) {
  const [extraByFriendId, setExtraByFriendId] = useState({});

  const addMessage = useCallback((friendId, message) => {
    setExtraByFriendId((prev) => ({
      ...prev,
      [friendId]: [...(prev[friendId] || []), { ...message, id: `extra-${Date.now()}` }],
    }));
  }, []);

  const getExtraMessages = useCallback(
    (friendId) => extraByFriendId[friendId] || [],
    [extraByFriendId]
  );

  return (
    <FriendsMessagesContext.Provider value={{ addMessage, getExtraMessages, extraByFriendId }}>
      {children}
    </FriendsMessagesContext.Provider>
  );
}

export function useFriendsMessages() {
  const ctx = useContext(FriendsMessagesContext);
  return ctx || { addMessage: () => {}, getExtraMessages: () => [], extraByFriendId: {} };
}
