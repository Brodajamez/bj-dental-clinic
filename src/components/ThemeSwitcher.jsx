import React, { useState } from 'react';
import { useTheme } from './ThemeProvider';
import './ThemeSwitcher.css';

const ThemeSwitcher = () => {
  const { currentTheme, themes, changeTheme, isAnimating } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const handleThemeChange = (themeName) => {
    changeTheme(themeName);
    setIsOpen(false);
  };

  return (
    <div className="theme-switcher">
      <button
        className={`theme-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Switch theme"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.25C13.1046 2.25 14 3.14543 14 4.25C14 5.35457 13.1046 6.25 12 6.25C10.8954 6.25 10 5.35457 10 4.25C10 3.14543 10.8954 2.25 12 2.25Z" fill="currentColor"/>
          <path d="M12 17.75C13.1046 17.75 14 18.6454 14 19.75C14 20.8546 13.1046 21.75 12 21.75C10.8954 21.75 10 20.8546 10 19.75C10 18.6454 10.8954 17.75 12 17.75Z" fill="currentColor"/>
          <path d="M4.25 12C4.25 10.8954 5.14543 10 6.25 10C7.35457 10 8.25 10.8954 8.25 12C8.25 13.1046 7.35457 14 6.25 14C5.14543 14 4.25 13.1046 4.25 12Z" fill="currentColor"/>
          <path d="M17.75 12C17.75 10.8954 18.6454 10 19.75 10C20.8546 10 21.75 10.8954 21.75 12C21.75 13.1046 20.8546 14 19.75 14C18.6454 14 17.75 13.1046 17.75 12Z" fill="currentColor"/>
        </svg>
        <span className="theme-label">Theme</span>
      </button>

      <div className={`theme-dropdown ${isOpen ? 'open' : ''}`}>
        <div className="theme-dropdown-header">
          <h4>Choose Theme</h4>
          <p>Customize your experience</p>
        </div>
        
        <div className="theme-options">
          {Object.entries(themes).map(([key, theme]) => (
            <button
              key={key}
              className={`theme-option ${currentTheme === key ? 'active' : ''}`}
              onClick={() => handleThemeChange(key)}
              disabled={isAnimating}
            >
              <div 
                className="theme-preview"
                style={{ background: theme.gradient }}
              >
                <div className="theme-preview-content">
                  <div className="preview-circle" style={{ background: theme.primary }}></div>
                  <div className="preview-circle" style={{ background: theme.secondary }}></div>
                  <div className="preview-circle" style={{ background: theme.accent }}></div>
                </div>
              </div>
              
              <div className="theme-info">
                <h5>{theme.name}</h5>
                <p>{theme.description}</p>
              </div>
              
              {currentTheme === key && (
                <div className="theme-active-indicator">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
        
        <div className="theme-dropdown-footer">
          <small>Theme preferences are saved locally</small>
        </div>
      </div>
      
      {isOpen && (
        <div 
          className="theme-overlay" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ThemeSwitcher;