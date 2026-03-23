import React from 'react';
import { useAppStore } from '../../store/appStore';
import type { AppView } from '../../types/color.types';
import { Tooltip } from '../shared/Tooltip';
import styles from './Sidebar.module.css';

interface NavItem {
  view: AppView;
  icon: string;
  label: string;
  description: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    view: 'palette',
    icon: '🎨',
    label: 'Palette',
    description: 'Generate color palettes',
  },
  {
    view: 'gradient',
    icon: '🌊',
    label: 'Gradient',
    description: 'Build CSS gradients',
  },
  {
    view: 'accessibility',
    icon: '♿',
    label: 'A11y',
    description: 'WCAG contrast checker',
  },
  {
    view: 'preview',
    icon: '🖥️',
    label: 'Preview',
    description: 'UI preview theater',
  },
  {
    view: 'export',
    icon: '📤',
    label: 'Export',
    description: 'Export design tokens',
  },
  {
    view: 'vault',
    icon: '🗄️',
    label: 'Vault',
    description: 'Saved palettes',
  },
];

export const Sidebar: React.FC = () => {
  const { state, dispatch } = useAppStore();

  const handleNavClick = (view: AppView) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  const handleThemeToggle = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  };

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <span>P</span>
        </div>
        <span className={styles.logoText}>Palette</span>
      </div>

      {/* Navigation */}
      <nav className={styles.nav} role="navigation" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <Tooltip key={item.view} content={item.description} position="right">
            <button
              className={`${styles.navItem} ${
                state.currentView === item.view ? styles.active : ''
              }`}
              onClick={() => handleNavClick(item.view)}
              aria-label={item.label}
              aria-current={state.currentView === item.view ? 'page' : undefined}
            >
              <span className={styles.navIcon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={styles.navLabel}>{item.label}</span>
            </button>
          </Tooltip>
        ))}
      </nav>

      {/* Footer */}
      <div className={styles.footer}>
        <Tooltip
          content={state.isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
          position="right"
        >
          <button
            className={styles.themeBtn}
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
          >
            <span aria-hidden="true">{state.isDarkMode ? '☀️' : '🌙'}</span>
            <span className={styles.navLabel}>
              {state.isDarkMode ? 'Light' : 'Dark'}
            </span>
          </button>
        </Tooltip>
      </div>
    </aside>
  );
};
