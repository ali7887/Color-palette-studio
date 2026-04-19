// src/components/PaletteGenerator/HarmonySelector.tsx
import type { HarmonyType } from '../../types/color.types';
import styles from './HarmonySelector.module.css';

interface HarmonySelectorProps {
  value: HarmonyType;
  onChange: (type: HarmonyType) => void;
}

const harmonies: { value: HarmonyType; label: string; desc: string }[] = [
  { value: 'monochromatic', label: 'Monochromatic', desc: 'Single color variations' },
  { value: 'complementary', label: 'Complementary', desc: 'Opposite colors' },
  { value: 'analogous', label: 'Analogous', desc: 'Adjacent colors' },
  { value: 'triadic', label: 'Triadic', desc: '3 evenly spaced colors' },
  { value: 'tetradic', label: 'Tetradic', desc: '4 evenly spaced colors' },
  { value: 'split-complementary', label: 'Split Complementary', desc: 'Base + 2 adjacent to complement' },
];

export const HarmonySelector = ({ value, onChange }: HarmonySelectorProps) => {
  return (
    <div className={styles.harmonySelector}>
      <label className={styles.label}>Color Harmony</label>
      <div className={styles.options}>
        {harmonies.map((harmony) => (
          <button
            key={harmony.value}
            onClick={() => onChange(harmony.value)}
            className={`${styles.option} ${value === harmony.value ? styles.active : ''}`}
          ><span className={styles.optionLabel}>{harmony.label}</span>
            <span className={styles.optionDesc}>{harmony.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
