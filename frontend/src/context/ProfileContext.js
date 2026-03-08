import React, { createContext, useContext, useState } from 'react';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [completedCount, setCompletedCount] = useState(3);

  return (
    <ProfileContext.Provider value={{ profile, setProfile, completedCount, setCompletedCount }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  return ctx;
}

/** Demo hesap için sabit profil (çocuk 4 yaşında). Şirket: Garanti, topluluk kodu ile. */
export const DEMO_PROFILE = {
  parentName: 'Ayşe Yılmaz',
  email: 'demo@momino.com',
  phone: '0532 111 22 33',
  city: 'İstanbul',
  mahalle: 'Kadıköy',
  company: 'Garanti BBVA',
  companyCommunityCode: 'GARANTI24',
  childName: 'Osman',
  childAge: 4,
  childGender: 'Erkek',
};
