// src/components/WCAGAnalyzer/WCAGAnalyzer.tsx
import { useState, useMemo } from 'react';
import { ContrastCard } from './ContrastCard';
import { hexToRgb } from '../../lib/colorMath';
import { 
  calculateContrastRatio, 
  checkWCAGCompliance 
} from '../../lib/contrastEngine';
import type { WCAGLevel } from '../../types/color.types';
import styles from './WCAGAnalyzer.module.css';

export const WCAGAnalyzer = () => {
  const [foreground, setForeground] = useState('#1f2937');
  const [background, setBackground] = useState('#ffffff');
  const [level, setLevel] = useState<WCAGLevel>('AA');

  const contrastRatio = useMemo(() => {
    const fgRgb = hexToRgb(foreground);
    const bgRgb = hexToRgb(background);
    return calculateContrastRatio(fgRgb, bgRgb);
  }, [foreground, background]);

  const compliance = useMemo(
    () => checkWCAGCompliance(contrastRatio, level),
    [contrastRatio, level]
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>WCAG Contrast Analyzer</h1>
          <p className={styles.subtitle}>
            Test color combinations for accessibility compliance
          </p>
        </header>

        {/* Color Pickers */}
        <div className={styles.pickerRow}>
          <div className={styles.pickerGroup}>
            <label className={styles.label}>Foreground (Text)</label>
            <div className={styles.pickerWrapper}>
              <input
                type="color"
                value={foreground}
                onChange={(e) => setForeground(e.target.value)}
                className={styles.colorInput}
              />
              <input
                type="text"
                value={foreground.toUpperCase()}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                    setForeground(val);
                  }
                }}
                className={styles.hexInput}
                maxLength={7}
              />
            </div>
          </div>

          <div className={styles.pickerGroup}>
            <label className={styles.label}>Background</label>
            <div className={styles.pickerWrapper}>
              <input
                type="color"
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                className={styles.colorInput}
              />
              <input
                type="text"
                value={background.toUpperCase()}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                    setBackground(val);
                  }
                }}
                className={styles.hexInput}
                maxLength={7}
              />
            </div>
          </div>
        </div>

        {/* Level Selector */}
        <div className={styles.levelSelector}>
          <span className={styles.levelLabel}>WCAG Level:</span>
          <div className={styles.levelButtons}>
            {(['AA', 'AAA'] as WCAGLevel[]).map((lvl) => (
              <button
                key={lvl}
                className={`${styles.levelBtn} ${
                  level === lvl ? styles.levelBtnActive : ''
                }`}
                onClick={() => setLevel(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div
          className={styles.preview}
          style={{ background, color: foreground }}
        >
          <p className={styles.previewText}>
            The quick brown fox jumps over the lazy dog
          </p>
          <p className={styles.previewLarge}>Aa</p>
        </div>

        {/* Contrast Ratio */}
        <div className={styles.ratioCard}>
          <span className={styles.ratioLabel}>Contrast Ratio</span>
          <span className={styles.ratioValue}>
            {contrastRatio.toFixed(2)}:1
          </span>
        </div>

        {/* Compliance Cards */}
        <div className={styles.complianceGrid}>
          <ContrastCard
            title="Normal Text"
            required={level === 'AA' ? 4.5 : 7}
            actual={contrastRatio}
            passes={compliance.normalText}
          />
          <ContrastCard
            title="Large Text"
            required={level === 'AA' ? 3 : 4.5}
            actual={contrastRatio}
            passes={compliance.largeText}
          />
          <ContrastCard
            title="UI Components"
            required={3}
            actual={contrastRatio}
            passes={compliance.uiComponents}
          /></div>
      </div>
    </div>
  );
};
