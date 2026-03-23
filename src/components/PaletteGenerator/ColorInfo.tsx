import { useState } from 'react';
import styles from './ColorInfo.module.css';

interface ColorInfoProps {
  hex: string;
  hsl: { h: number; s: number; l: number };
  rgb: { r: number; g: number; b: number };
}

type CopiedKey = 'hex' | 'rgb' | 'hsl' | 'css' | null;

export const ColorInfo = ({ hex, hsl, rgb }: ColorInfoProps) => {
  const [copied, setCopied] = useState<CopiedKey>(null);

  const copyToClipboard = (value: string, key: CopiedKey) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    });
  };

  const formats = [
    {
      key: 'hex' as CopiedKey,
      label: 'HEX',
      value: hex.toUpperCase(),
      color: '#6366f1',
    },
    {
      key: 'rgb' as CopiedKey,
      label: 'RGB',
      value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      color: '#10b981',
    },
    {
      key: 'hsl' as CopiedKey,
      label: 'HSL',
      value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      color: '#f59e0b',
    },
    {
      key: 'css' as CopiedKey,
      label: 'CSS VAR',
      value: `--color-primary: ${hex.toUpperCase()};`,
      color: '#ec4899',
    },
  ];

  return (
    <div className={styles.container}>
      <p className={styles.sectionLabel}>COLOR VALUES</p>
      <div className={styles.grid}>
        {formats.map((fmt) => (
          <button
            key={fmt.key}
            className={`${styles.chip} ${copied === fmt.key ? styles.copied : ''}`}
            onClick={() => copyToClipboard(fmt.value, fmt.key)}
            style={{ '--accent': fmt.color } as React.CSSProperties}
          >
            <span className={styles.chipLabel}>{fmt.label}</span>
            <span className={styles.chipValue}>{fmt.value}</span>
            <span className={styles.chipAction}>
              {copied === fmt.key ? (
                <span className={styles.checkIcon}>✓</span>
              ) : (
                <span className={styles.copyIcon}>⎘</span>
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
