import React from 'react';
import { useAppStore } from '../../store/appStore';
import styles from './Header.module.css';

const VIEW_META: Record<string, { title: string; subtitle: string }> = {
  palette:       { title: 'Palette Generator',  subtitle: 'Create harmonious color palettes'    },
  gradient:      { title: 'Gradient Builder',   subtitle: 'Design multi-stop gradients'         },
  accessibility: { title: 'Contrast Checker',   subtitle: 'WCAG 2.1 compliance analysis'        },
  preview:       { title: 'UI Preview Theater', subtitle: 'See your colors in context'          },
  export:        { title: 'Export Tokens',      subtitle: 'CSS · Tailwind · SCSS · JSON'        },
  vault:         { title: 'Palette Vault',      subtitle: 'Saved palettes & history'            },
};

export const Header: React.FC = () => {
  const { state } = useAppStore();
  const meta = VIEW_META[state.activeView] ?? VIEW_META['palette'];

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{meta.title}</h1>
        <p className={styles.subtitle}>{meta.subtitle}</p>
      </div>

      <div className={styles.right}>
        <button
          className={styles.iconButton}
          title="Keyboard shortcuts"
          aria-label="Keyboard shortcuts"
        >
          ⌨
        </button>

        <div className={styles.divider} />

        <button
          className={styles.iconButton}
          title="GitHub repository"
          aria-label="View source on GitHub"
          onClick={() =>
            window.open('https://github.com', '_blank')
          }
        >
          ⌥
        </button>
      </div>
    </header>
  );
};
