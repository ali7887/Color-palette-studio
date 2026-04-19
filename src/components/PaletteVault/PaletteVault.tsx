// src/components/PaletteVault/PaletteVault.tsx
import { useAppStore } from '../../store/appStore';
import styles from './PaletteVault.module.css';

export const PaletteVault = () => {
  const { state, dispatch } = useAppStore();

  return (
    <div className={styles.vault}>
      <h1>Palette Vault</h1>
      
      {state.savedPalettes.length === 0 ? (
        <p className={styles.empty}>No saved palettes yet</p>
      ) : (
        <div className={styles.grid}>
          {state.savedPalettes.map(palette => (
            <div key={palette.id} className={styles.card}>
              <h3>{palette.name}</h3>
              <div className={styles.colors}>
                {palette.colors.map(c => (
                  <div key={c.id} style={{ background: c.hex, width: 40, height: 40, borderRadius: 8 }} />
                ))}
              </div>
              <button onClick={() => dispatch({ type: 'DELETE_PALETTE', payload: palette.id })}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
