// src/components/PaletteGenerator/ColorCard.tsx
import { useState } from 'react';
import type { Color } from '../../types/color.types';
import styles from './ColorCard.module.css';

interface ColorCardProps {
  color: Color;
  onCopy?: () => void;
  showFormats?: boolean;
}

export const ColorCard = ({ color, onCopy, showFormats = true }: ColorCardProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={styles.colorCard}>
      <div
        className={styles.swatch}
        style={{ backgroundColor: color.hex }}
        onClick={() => handleCopy(color.hex)}
      />
      {showFormats && (
        <div className={styles.formats}>
          <button onClick={() => handleCopy(color.hex)} className={styles.format}>
            <span className={styles.formatLabel}>HEX</span>
            <span className={styles.formatValue}>{color.hex}</span>
          </button>
          <button
            onClick={() => handleCopy(`rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`)}
            className={styles.format}
          >
            <span className={styles.formatLabel}>RGB</span>
            <span className={styles.formatValue}>
              {color.rgb.r}, {color.rgb.g}, {color.rgb.b}
            </span>
          </button>
          <button
            onClick={() =>
              handleCopy(`hsl(${Math.round(color.hsl.h)}, ${Math.round(color.hsl.s)}%, ${Math.round(color.hsl.l)}%)`)
            }
            className={styles.format}
          >
            <span className={styles.formatLabel}>HSL</span>
            <span className={styles.formatValue}>
              {Math.round(color.hsl.h)}, {Math.round(color.hsl.s)}%, {Math.round(color.hsl.l)}%
            </span>
          </button>
        </div>
      )}
      {copied && <div className={styles.copiedToast}>Copied!</div>}
    </div>
  );
};
