import React, { createContext, useState, useMemo, useContext, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme, nightTheme } from '../utils/const';

type ThemeType = 'light' | 'dark' | 'night';

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

function getTheme(theme: ThemeType) {
  switch (theme) {
    case 'dark':
      return darkTheme;
    case 'night':
      return nightTheme;
    default:
      return lightTheme;
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>('light');

  const appliedTheme = useMemo(() => getTheme(theme), [theme]);

  useEffect(() => {
    document.body.style.backgroundColor = appliedTheme.palette.background.default;
    document.body.style.color = appliedTheme.palette.text.primary;
  }, [appliedTheme]);

  const contextValue = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={appliedTheme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  );
}
