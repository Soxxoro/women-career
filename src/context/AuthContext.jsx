import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_ACCOUNTS } from '../data/mockUsers';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentAccount, setCurrentAccount] = useState(() => {
    const saved = localStorage.getItem('wc_auth_account');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (currentAccount) {
      localStorage.setItem('wc_auth_account', JSON.stringify(currentAccount));
    } else {
      localStorage.removeItem('wc_auth_account');
    }
  }, [currentAccount]);

  const loginAsDemo = (accountId) => {
    const found = DEMO_ACCOUNTS.find((a) => a.id === accountId);
    if (found) {
      setCurrentAccount(found);
      return found;
    }
    return null;
  };

  const logout = () => {
    setCurrentAccount(null);
  };

  return (
    <AuthContext.Provider value={{ currentAccount, loginAsDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
