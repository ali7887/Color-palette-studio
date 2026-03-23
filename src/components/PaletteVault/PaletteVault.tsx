import React from 'react';
import styles from './PaletteVault.module.css';

export const PaletteVault: React.FC = () => {
  return (
    <div className={styles.placeholder}>
      <h2>🗄️ Palette Vault</h2>
      <p>Your saved palettes will appear here</p>
    </div>
  );
};
