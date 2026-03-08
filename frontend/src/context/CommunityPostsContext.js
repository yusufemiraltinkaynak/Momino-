import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { getInitialPostsForCommunity } from '../data/communityPosts';

const CommunityPostsContext = createContext(null);

export function CommunityPostsProvider({ children }) {
  const [userPostsByCommunityId, setUserPostsByCommunityId] = useState({});

  const addPost = useCallback((communityId, text, authorName = 'Ayşe Y.') => {
    const post = {
      id: `post-${Date.now()}`,
      authorName,
      text: text.trim(),
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
    };
    setUserPostsByCommunityId((prev) => ({
      ...prev,
      [communityId]: [post, ...(prev[communityId] || [])],
    }));
  }, []);

  const getPosts = useCallback(
    (communityId) => {
      const initial = getInitialPostsForCommunity(communityId);
      const userPosts = userPostsByCommunityId[communityId] || [];
      return [...userPosts, ...initial];
    },
    [userPostsByCommunityId]
  );

  const value = useMemo(
    () => ({
      getPosts,
      addPost,
    }),
    [getPosts, addPost]
  );

  return (
    <CommunityPostsContext.Provider value={value}>
      {children}
    </CommunityPostsContext.Provider>
  );
}

export function useCommunityPosts() {
  const ctx = useContext(CommunityPostsContext);
  return (
    ctx || {
      getPosts: () => [],
      addPost: () => {},
    }
  );
}
