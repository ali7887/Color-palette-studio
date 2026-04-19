import { useMemo } from 'react';
import { ShadeChip } from './ShadeChip';
import styles from './ShadeGrid.module.css';

// ============================================================
// TYPES
// ============================================================

interface ShadeGridProps {
  baseHex: string;
  shades:  { level: number; hex: string }[];
}

// ============================================================
// COMPONENT
// ============================================================

export function ShadeGrid({ baseHex, shades }: ShadeGridProps) {
  // تشخیص نزدیک‌ترین سطح به رنگ پایه
  const baseLevel = useMemo(() => {
    if (shades.length === 0) return 500;

    let closestLevel = 500;
    let minDiff = Infinity;

    shades.forEach(({ level, hex }) => {
      const diff = Math.abs(
        parseInt(hex.slice(1), 16) - parseInt(baseHex.slice(1), 16)
      );
      if (diff < minDiff) {
        minDiff      = diff;
        closestLevel = level;
      }
    });

    return closestLevel;
  }, [baseHex, shades]);

  if (shades.length === 0) return null;

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Color Scale</h3>
        <span className={styles.subtitle}>
          {shades.length} shades · click to copy HEX
        </span>
      </div>

      <div className={styles.grid}>
        {shades.map(({ level, hex }) => (
          <ShadeChip
            key={level}
            level={level}
            hex={hex}
            isBase={level === baseLevel}
          />
        ))}
      </div>
    </section>
  );
}
