import React, { createContext, useContext, useMemo, useState } from 'react';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [course, setCourse] = useState(null);

  const value = useMemo(() => ({
    user,
    course,
    isLoggedIn: Boolean(user),
    login: (nextUser, nextCourse) => {
      setUser(nextUser);
      setCourse(nextCourse);
    },
    logout: () => {
      setUser(null);
      setCourse(null);
    },
  }), [user, course]);

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
}
