import { useState, useCallback } from 'react';
import styles from './ShadeChip.module.css';

// ============================================================
// TYPES
// ============================================================

interface ShadeChipProps {
  level:  number;
  hex:    string;
  isBase: boolean;
}

// ============================================================
// UTILITY — تشخیص رنگ متن مناسب
// ============================================================

const getTextColor = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  // فرمول Perceived Brightness (ITU-R BT.601)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? '#1a1a1a' : '#f5f5f5';
};

// ============================================================
// COMPONENT
// ============================================================

export function ShadeChip({ level, hex, isBase }: ShadeChipProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  }, [hex]);

  const textColor = getTextColor(hex);

  return (
    <button
      className={`${styles.chip} ${isBase ? styles.chipBase : ''}`}
      style={{ background: hex, color: textColor }}
      onClick={handleCopy}
      title={`Copy ${hex}`}
      aria-label={`Color level ${level}: ${hex}${isBase ? ' (base)' : ''}`}
    >
      <span className={styles.level}>
        {level}
        {isBase && <span className={styles.baseBadge}>●</span>}
      </span>
      <span className={styles.hexValue}>
        {copied ? '✓ Copied' : hex.toUpperCase()}
      </span>
    </button>
  );
}
