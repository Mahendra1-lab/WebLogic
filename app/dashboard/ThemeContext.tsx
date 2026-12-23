'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';

type Theme = 'dark' | 'light' | 'blue' | 'purple' | 'green';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  bgClass: string;
  cardClass: string;
  textClass: string;
  borderClass: string;
  accentClass: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themes = {
  dark: {
    bgClass: 'bg-[#0a0f1c]',
    cardClass: 'bg-[#111827]',
    textClass: 'text-white',
    borderClass: 'border-gray-800',
    accentClass: 'text-blue-400',
  },
  light: {
    bgClass: 'bg-gray-50',
    cardClass: 'bg-white',
    textClass: 'text-gray-900',
    borderClass: 'border-gray-200',
    accentClass: 'text-blue-600',
  },
  blue: {
    bgClass: 'bg-blue-950',
    cardClass: 'bg-blue-900',
    textClass: 'text-blue-50',
    borderClass: 'border-blue-800',
    accentClass: 'text-blue-300',
  },
  purple: {
    bgClass: 'bg-purple-950',
    cardClass: 'bg-purple-900',
    textClass: 'text-purple-50',
    borderClass: 'border-purple-800',
    accentClass: 'text-purple-300',
  },
  green: {
    bgClass: 'bg-green-950',
    cardClass: 'bg-green-900',
    textClass: 'text-green-50',
    borderClass: 'border-green-800',
    accentClass: 'text-green-300',
  },
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('dashboard-theme') as Theme;
    if (saved && themes[saved]) setTheme(saved);
  }, []);

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('dashboard-theme', newTheme);
  };

  const currentTheme = themes[theme];

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: handleSetTheme,
        ...currentTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
