import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Premium Theme Configurations
const themes = {
  medical: {
    name: 'Medical Professional',
    primary: '#2563eb',
    secondary: '#10b981',
    accent: '#7c3aed',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #0891b2 100%)',
    description: 'Clean, trustworthy medical theme'
  },
  luxury: {
    name: 'Luxury Gold',
    primary: '#d97706',
    secondary: '#0891b2',
    accent: '#dc2626',
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)',
    description: 'Elegant gold and blue luxury theme'
  },
  nature: {
    name: 'Natural Health',
    primary: '#059669',
    secondary: '#0891b2',
    accent: '#7c3aed',
    gradient: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)',
    description: 'Fresh, natural green theme'
  },
  modern: {
    name: 'Modern Tech',
    primary: '#7c3aed',
    secondary: '#2563eb',
    accent: '#10b981',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #c084fc 100%)',
    description: 'Contemporary purple and blue theme'
  },
  warm: {
    name: 'Warm Care',
    primary: '#ea580c',
    secondary: '#10b981',
    accent: '#2563eb',
    gradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #fb923c 100%)',
    description: 'Warm, caring orange theme'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('medical');
  const [isAnimating, setIsAnimating] = useState(false);

  const applyTheme = (themeName) => {
    const theme = themes[themeName];
    if (!theme) return;

    setIsAnimating(true);
    
    // Apply CSS custom properties
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-gradient', theme.gradient);
    
    // Update primary blue references to use theme primary
    root.style.setProperty('--primary-blue-600', theme.primary);
    root.style.setProperty('--gradient-primary', theme.gradient);
    
    setTimeout(() => setIsAnimating(false), 500);
  };

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      applyTheme(themeName);
      localStorage.setItem('bj-dental-theme', themeName);
    }
  };

  useEffect(() => {
    // Load saved theme or default to medical
    const savedTheme = localStorage.getItem('bj-dental-theme') || 'medical';
    setCurrentTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const contextValue = {
    currentTheme,
    themes,
    changeTheme,
    isAnimating,
    getCurrentThemeConfig: () => themes[currentTheme]
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;