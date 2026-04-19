// src/components/PaletteGenerator/PaletteGenerator.tsx
import { useState, useEffect } from 'react';
import { useAppStore } from '../../store/appStore';
import { ColorPicker } from './ColorPicker';
import { createColor, generateShadeScale, hexToRgb, rgbToHsl } from '../../lib/colorMath';
import { generateHarmony } from '../../lib/harmonyEngine';
import type { HarmonyType, Color } from '../../types/color.types';
import styles from './PaletteGenerator.module.css';

export const PaletteGenerator = () => {
  const { state, dispatch } = useAppStore();
  const [currentColor, setCurrentColor] = useState('#6366F1');
  const [harmonyType, setHarmonyType] = useState<HarmonyType>('complementary');
  const [generatedShades, setGeneratedShades] = useState<Color[]>([]);
  const [harmonyColors, setHarmonyColors] = useState<Color[]>([]);

  useEffect(() => {
    const color = createColor(currentColor);
    const shades = generateShadeScale(color);
    const harmony = generateHarmony(color, harmonyType);

    setGeneratedShades(shades);
    setHarmonyColors(harmony);
  }, [currentColor, harmonyType]);

  const handleColorChange = (hex: string) => {
    setCurrentColor(hex);
  };

  const handleSavePalette = () => {
    const paletteName = prompt('Enter palette name:');
    if (!paletteName) return;

    const color = createColor(currentColor, paletteName);

    dispatch({
      type: 'SAVE_PALETTE',
      payload: {
        id: Date.now().toString(),
        name: paletteName,
        baseColor: color,
        harmonyType,
        colors: harmonyColors,
        shades: generatedShades,
        tags: [],
        isFavorite: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    });
  };

  const rgb = hexToRgb(currentColor);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Palette Generator</h1>
        <p className={styles.subtitle}>Create beautiful color palettes</p>
      </div>

      <div className={styles.content}>
        <div className={styles.pickerSection}>
          <div className={styles.pickerCard}>
            <h2 className={styles.pickerTitle}>Color Picker</h2>
            <ColorPicker value={currentColor} onChange={handleColorChange} />
          </div>
        </div>

        <div className={styles.resultsSection}>
          <div className={styles.colorValues}>
            <div className={styles.valueCard}>
              <div className={styles.valueLabel}>HEX</div>
              <div className={styles.valueText}>{currentColor}</div>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueLabel}>RGB</div>
              <div className={styles.valueText}>
                {rgb.r}, {rgb.g}, {rgb.b}
              </div>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueLabel}>HSL</div>
              <div className={styles.valueText}>
                {Math.round(hsl.h)}°, {Math.round(hsl.s)}%, {Math.round(hsl.l)}%
              </div>
            </div>
          </div>

          <div className={styles.scaleSection}>
            <div className={styles.scaleHeader}>
              <h2 className={styles.scaleTitle}>Color Scale</h2>
            </div>
            <div className={styles.scaleGrid}>
              {generatedShades.map((shade, idx) => (
                <div
                  key={idx}
                  className={styles.shadeCard}
                  style={{ backgroundColor: shade.hex }}
                  onClick={() => navigator.clipboard.writeText(shade.hex)}
                >
                  <div className={styles.shadeLabel}>{shade.name || `Shade ${idx + 1}`}</div>
                  <div className={styles.shadeValue}>{shade.hex}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.harmonySection}>
            <div className={styles.harmonyTabs}>
              {(['complementary', 'analogous', 'triadic', 'tetradic', 'split-complementary'] as HarmonyType[]).map((type) => (
                <button
                  key={type}
                  className={`${styles.harmonyTab} ${harmonyType === type ? styles.active : ''}`}
                  onClick={() => setHarmonyType(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
            <div className={styles.harmonyGrid}>
              {harmonyColors.map((color, idx) => (
                <div key={idx} className={styles.harmonyCard}>
                  <div
                    className={styles.harmonyColor}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => navigator.clipboard.writeText(color.hex)}
                  />
                  <div className={styles.harmonyLabel}>Color {idx + 1}</div>
                  <div className={styles.harmonyValue}>{color.hex}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.saveButton} onClick={handleSavePalette}>
              Save Palette
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
