import styles from './Sidebar.module.css';
import { useAppStore } from '../../store/appStore';

export const Sidebar = () => {
  const { state, dispatch } = useAppStore();

  const navItems = [
    {
      section: 'CREATE',
      items: [
        { id: 'palette', icon: '+', label: 'Palette Generator' },
        { id: 'gradient', icon: '◈', label: 'Gradient Builder' },
      ]
    },
    {
      section: 'ANALYZE',
      items: [
        { id: 'contrast', icon: '◎', label: 'Contrast Checker' },
        { id: 'preview', icon: '▦', label: 'UI Preview' },
      ]
    },
    {
      section: 'OUTPUT',
      items: [
        { id: 'export', icon: '○', label: 'Export Tokens' },
        { id: 'vault', icon: '▣', label: 'Palette Vault' },
      ]
    },
  ];

  return (
    <div className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🎨</span>
        <div className={styles.logoText}>
          <span className={styles.logoTitle}>Palette Studio</span>
          <span className={styles.logoSubtitle}>Color Tooling</span>
        </div>
      </div>

      {/* Nav */}
      <nav className={styles.nav}>
        {navItems.map((section) => (
          <div key={section.section} className={styles.navSection}>
            <span className={styles.navSectionLabel}>{section.section}</span>
            {section.items.map((item) => (
              <button
                key={item.id}
                className={`${styles.navItem} ${
                  state.currentView === item.id ? styles.active : ''
                }`}
                onClick={() =>
                  dispatch({ type: 'SET_VIEW', payload: item.id as any })
                }
              >
                <span className={styles.navItemIcon}>{item.icon}</span>
                <span className={styles.navItemText}>{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className={styles.footer}>
        <p className={styles.footerText}>Built with React + TypeScript</p>
      </div>
    </div>
  );
};
