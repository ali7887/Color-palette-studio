import React from 'react';
import { useAppStore } from '../../store/appStore';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  {
    id: 'palette',
    icon: '✦',
    label: 'Palette Generator',
    section: 'Create',
  },
  {
    id: 'gradient',
    icon: '◈',
    label: 'Gradient Builder',
    section: null,
  },
  {
    id: 'accessibility',
    icon: '◎',
    label: 'Contrast Checker',
    section: 'Analyze',
  },
  {
    id: 'preview',
    icon: '▦',
    label: 'UI Preview',
    section: null,
  },
  {
    id: 'export',
    icon: '⬡',
    label: 'Export Tokens',
    section: 'Output',
  },
  {
    id: 'vault',
    icon: '⊟',
    label: 'Palette Vault',
    section: null,
  },
] as const;

export const Sidebar: React.FC = () => {
  const { state, dispatch } = useAppStore();

  let lastSection: string | null = null;

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoMark}>🎨</div>
        <div className={styles.logoText}>
          <span className={styles.logoName}>Palette Studio</span>
          <span className={styles.logoTagline}>Color Tooling</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const showSection = item.section && item.section !== lastSection;
          if (item.section) lastSection = item.section;

          return (
            <React.Fragment key={item.id}>
              {showSection && (
                <div className={styles.navSection}>{item.section}</div>
              )}
              <button
                className={`${styles.navItem} ${
                  state.activeView === item.id ? styles.active : ''
                }`}
                onClick={() =>
                  dispatch({ type: 'SET_VIEW', payload: item.id as any })
                }
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={styles.footer}>
        <p className={styles.footerText}>
          Built with React + TypeScript
        </p>
      </div>
    </aside>
  );
};
