import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('lumen_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  function signIn(email) {
    const u = { email, name: email.split('@')[0] };
    setUser(u);
    localStorage.setItem('lumen_user', JSON.stringify(u));
  }

  function signUp(name, email) {
    const u = { email, name };
    setUser(u);
    localStorage.setItem('lumen_user', JSON.stringify(u));
  }

  function signOut() {
    setUser(null);
    localStorage.removeItem('lumen_user');
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
