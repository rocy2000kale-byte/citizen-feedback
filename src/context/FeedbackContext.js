import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const FeedbackContext = createContext(null);
export const useFeedback = () => useContext(FeedbackContext);

export function FeedbackProvider({ children }) {
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem('cfs_feedback');
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cfs_feedback', JSON.stringify(items));
  }, [items]);

  const addFeedback = (entry) => {
    const withId = { id: Date.now().toString(), date: new Date().toISOString(), status: 'Submitted', ...entry };
    setItems((prev) => [withId, ...prev]);
  };

  const value = useMemo(() => ({ items, addFeedback }), [items]);
  return <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>;
}

export default FeedbackContext;



