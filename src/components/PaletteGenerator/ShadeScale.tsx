// src/components/PaletteGenerator/ShadeScale.tsx
import { useState } from 'react';
import type { Color } from '../../types/color.types';
import styles from './ShadeScale.module.css';

interface ShadeScaleProps {
  shades: Record<string, Color>;
  onCopy?: (shade: string) => void;
}

const shadeKeys = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];

export const ShadeScale = ({ shades, onCopy }: ShadeScaleProps) => {
  const [copiedShade, setCopiedShade] = useState<string | null>(null);

  const handleCopy = (key: string, hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedShade(key);
    onCopy?.(key);
    setTimeout(() => setCopiedShade(null), 1500);
  };

  return (
    <div className={styles.shadeScale}>
      <h3 className={styles.title}>Shade Scale</h3>
      <div className={styles.shades}>
        {shadeKeys.map((key) => {
          const shade = shades[key];
          if (!shade) return null;
          return (
            <button
              key={key}
              className={styles.shade}
              onClick={() => handleCopy(key, shade.hex)}
              style={{ backgroundColor: shade.hex }}
            >
              <span className={styles.shadeLabel}>{key}</span>
              <span className={styles.shadeHex}>{shade.hex}</span>
              {copiedShade === key && <span className={styles.copied}>✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
