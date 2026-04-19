// src/components/UIPreview/UIPreview.tsx
import { useAppStore } from '../../store/appStore';
import styles from './UIPreview.module.css';

export const UIPreview = () => {
  const { state } = useAppStore();
  const primary = state.activePalette?.colors[0]?.hex || '#6366F1';

  return (
    <div className={styles.preview}>
      <h1>UI Preview Theater</h1>
      
      <div className={styles.section}>
        <h2>Buttons</h2>
        <button style={{ background: primary, color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px' }}>
          Primary Button
        </button>
      </div>

      <div className={styles.section}>
        <h2>Card</h2>
        <div style={{ border: `2px solid ${primary}`, borderRadius: '12px', padding: '24px' }}>
          <h3 style={{ color: primary }}>Card Title</h3>
          <p>This is a sample card using your palette colors.</p>
        </div>
      </div>
    </div>
  );
};
