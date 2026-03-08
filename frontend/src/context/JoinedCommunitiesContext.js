import React, { createContext, useContext, useState, useCallback } from 'react';
import { getCommunityById } from '../data/communities';

const JoinedCommunitiesContext = createContext(null);

export function JoinedCommunitiesProvider({ children }) {
  const [joinedIds, setJoinedIds] = useState([]);

  const isJoined = useCallback(
    (id) => joinedIds.includes(id),
    [joinedIds]
  );

  const joinCommunity = useCallback((id, enteredCode) => {
    const community = getCommunityById(id);
    if (!community) return false;
    if (community.isCompany && community.joinCode) {
      if (enteredCode?.toUpperCase().trim() !== community.joinCode) return false;
    }
    setJoinedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    return true;
  }, []);

  return (
    <JoinedCommunitiesContext.Provider value={{ joinedIds, isJoined, joinCommunity }}>
      {children}
    </JoinedCommunitiesContext.Provider>
  );
}

export function useJoinedCommunities() {
  const ctx = useContext(JoinedCommunitiesContext);
  return ctx || { joinedIds: [], isJoined: () => false, joinCommunity: () => false };
}
