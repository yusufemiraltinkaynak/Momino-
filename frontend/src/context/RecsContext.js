import React, { createContext, useContext, useState, useCallback } from 'react';

const RecsContext = createContext(null);

/** Örnek: üye olunan kurumlar (randevu alınca veya manuel eklenebilir) */
const INITIAL_MY_INSTITUTIONS = [
  { id: '4', title: 'Dr. Ayşe Y. – Çocuk Gelişimi', category: 'Psikolog' },
  { id: '3', title: 'Güneş Montessori', category: 'Kreş' },
];

/** Örnek: randevular */
const INITIAL_APPOINTMENTS = [
  { id: 'a1', recId: '4', recTitle: 'Dr. Ayşe Y. – Çocuk Gelişimi', date: '2025-03-10', time: '10:00' },
  { id: 'a2', recId: '3', recTitle: 'Güneş Montessori', date: '2025-03-12', time: '14:00' },
];

/** Kurumla mesajlaşma: recId -> [{ fromMe, text, time }] */
const INITIAL_MESSAGES = {
  '4': [
    { id: '1', fromMe: false, text: 'Merhaba, randevunuz 10 Mart 10:00 için onaylandı.', time: '09:00' },
    { id: '2', fromMe: true, text: 'Teşekkürler, online mı yüz yüze mi?', time: '09:15' },
    { id: '3', fromMe: false, text: 'Online. Link randevudan 1 saat önce gönderilecek.', time: '09:20' },
  ],
  '3': [
    { id: '1', fromMe: false, text: 'Güneş Montessori’ye hoş geldiniz. Kayıt formu e-posta ile iletildi.', time: 'Dün' },
    { id: '2', fromMe: true, text: 'Doldurdum, teşekkürler.', time: 'Dün' },
  ],
};

export function RecsProvider({ children }) {
  const [myInstitutions, setMyInstitutions] = useState(INITIAL_MY_INSTITUTIONS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [institutionMessages, setInstitutionMessages] = useState(INITIAL_MESSAGES);

  const addInstitution = useCallback((rec) => {
    setMyInstitutions((prev) => (prev.some((i) => i.id === rec.id) ? prev : [...prev, { id: rec.id, title: rec.title, category: rec.category }]));
  }, []);

  const addAppointment = useCallback((recId, recTitle, date, time) => {
    setAppointments((prev) => [...prev, { id: `a-${Date.now()}`, recId, recTitle, date, time }]);
  }, []);

  const addInstitutionMessage = useCallback((recId, message) => {
    setInstitutionMessages((prev) => ({
      ...prev,
      [recId]: [...(prev[recId] || []), { ...message, id: `msg-${Date.now()}` }],
    }));
  }, []);

  return (
    <RecsContext.Provider
      value={{
        myInstitutions,
        appointments,
        institutionMessages,
        addInstitution,
        addAppointment,
        addInstitutionMessage,
      }}
    >
      {children}
    </RecsContext.Provider>
  );
}

export function useRecs() {
  const ctx = useContext(RecsContext);
  return (
    ctx || {
      myInstitutions: [],
      appointments: [],
      institutionMessages: {},
      addInstitution: () => {},
      addAppointment: () => {},
      addInstitutionMessage: () => {},
    }
  );
}
