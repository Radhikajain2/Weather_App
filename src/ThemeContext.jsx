import React, { createContext, useState } from 'react';
import { lightTheme, darkTheme } from './theme';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Start always on dark mode
  const [isDark, setIsDark] = useState(true);
  const [theme, setTheme] = useState(darkTheme);

  // Toggle to switch theme manually
  const toggleTheme = () => {
    if (isDark) {
      setTheme(lightTheme);
      setIsDark(false);
    } else {
      setTheme(darkTheme);
      setIsDark(true);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
