import React from 'react';
import { useAppStore } from '../../store/appStore';
import styles from './Header.module.css';

const VIEW_TITLES: Record<string, { title: string; subtitle: string }> = {
  palette:       { title: 'Palette Generator',      subtitle: 'Create harmonious color palettes from any base color' },
  gradient:      { title: 'Gradient Builder',        subtitle: 'Design stunning CSS gradients with drag & drop' },
  accessibility: { title: 'Accessibility Analyzer',  subtitle: 'Check WCAG contrast ratios for your color pairs' },
  preview:       { title: 'UI Preview Theater',       subtitle: 'See your palette in action on real UI components' },
  export:        { title: 'Export Design Tokens',    subtitle: 'Export CSS variables, SCSS, Tailwind config & JSON' },
  vault:         { title: 'Palette Vault',           subtitle: 'Your saved palettes and gradients collection' },
};

export const Header: React.FC = () => {
  const { state } = useAppStore();
  const viewInfo = VIEW_TITLES[state.currentView] ?? VIEW_TITLES.palette;

  return (
    <header className={styles.header}>
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{viewInfo.title}</h1>
        <p className={styles.subtitle}>{viewInfo.subtitle}</p>
      </div>

      <div className={styles.actions}>
        {state.activePalette && (
          <div className={styles.activeIndicator}>
            <div
              className={styles.activeDot}
              style={{ backgroundColor: state.activePalette.baseColor.hex }}
            />
            <span className={styles.activeName}>
              {state.activePalette.name}
            </span>
          </div>
        )}
      </div>
    </header>
  );
};
