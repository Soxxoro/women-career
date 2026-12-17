import React, { createContext, useContext, useEffect, useState } from 'react';
import { DarkModeWipeOverlay } from '../animations';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('wc_theme') || 'light';
  });
  const [wipeState, setWipeState] = useState({
    isWiping: false,
    origin: { x: 0, y: 0 },
    targetTheme: 'light',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('wc_theme', theme);
  }, [theme]);

  const toggleTheme = (e) => {
    const next = theme === 'light' ? 'dark' : 'light';
    const rect = e?.currentTarget?.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: window.innerWidth - 40, y: 32 };

    setWipeState({ isWiping: true, origin, targetTheme: next });
    setTheme(next);
    setTimeout(() => {
      setWipeState((prev) => ({ ...prev, isWiping: false }));
    }, 760);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <DarkModeWipeOverlay {...wipeState} />
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
