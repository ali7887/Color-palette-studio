import { useState } from 'react';
import { getContrastRatio } from '../../lib/colorMath';
import WcagStatusRow from './WcagStatusRow';
import styles from './ContrastChecker.module.css';

interface ContrastCheckerProps {
  baseColor: { h: number; s: number; l: number };
}

export default function ContrastChecker({ }: ContrastCheckerProps) {
  const [fgColor, setFgColor] = useState('#1a1a1a');
  const [bgColor, setBgColor] = useState('#ffffff');

  const ratio = getContrastRatio(fgColor, bgColor);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Contrast Checker</h3>

      <div className={styles.colorInputs}>
        <div className={styles.inputGroup}>
          <label>Foreground</label>
          <input
            type="color"
            value={fgColor}
            onChange={(e) => setFgColor(e.target.value)}
            className={styles.colorInput}
          />
          <span className={styles.hexLabel}>{fgColor.toUpperCase()}</span>
        </div>

        <div className={styles.inputGroup}>
          <label>Background</label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className={styles.colorInput}
          />
          <span className={styles.hexLabel}>{bgColor.toUpperCase()}</span>
        </div>
      </div>

      <div className={styles.preview} style={{ backgroundColor: bgColor, color: fgColor }}>
        <span className={styles.previewText}>Aa</span>
        <span className={styles.ratio}>{ratio.toFixed(2)}:1</span>
      </div>

      <div className={styles.wcagResults}>
        <WcagStatusRow label="AA Normal" threshold={4.5} ratio={ratio} />
        <WcagStatusRow label="AA Large" threshold={3} ratio={ratio} />
        <WcagStatusRow label="AAA Normal" threshold={7} ratio={ratio} />
        <WcagStatusRow label="AAA Large" threshold={4.5} ratio={ratio} />
      </div>
    </div>
  );
}

