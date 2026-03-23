import { useState, useEffect } from 'react';
import type { Color, HSL } from '../../types/color.types';
import { hexToRgb, rgbToHsl, hslToRgb, rgbToHex } from '../../lib/colorMath';
import styles from './ColorPicker.module.css';

interface ColorPickerProps {
  initialColor?: Color;
  onColorChange: (color: Color) => void;
}

export const ColorPicker = ({ initialColor, onColorChange }: ColorPickerProps) => {
  const [hsl, setHsl] = useState<HSL>(
    initialColor?.hsl || { h: 220, s: 80, l: 50 }
  );
  const [hexInput, setHexInput] = useState<string>(
    initialColor?.hex || '#3B82F6'
  );

  // تبدیل HSL به Color کامل
  const hslToColor = (hslValue: HSL): Color => {
    const rgb = hslToRgb(hslValue);
    const hex = rgbToHex(rgb);
    return {
      hex,
      rgb,
      hsl: hslValue,
      name: `Custom ${hex}`,
    };
  };

  // وقتی HSL تغییر می‌کند
  useEffect(() => {
    const color = hslToColor(hsl);
    setHexInput(color.hex);
    onColorChange(color);
  }, [hsl]);

  // وقتی HEX input تغییر می‌کند
  const handleHexChange = (value: string) => {
    setHexInput(value);
    
    // اگر HEX معتبر است
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      const rgb = hexToRgb(value);
      if (rgb) {
        const newHsl = rgbToHsl(rgb);
        setHsl(newHsl);
      }
    }
  };

  const previewColor = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  return (
    <div className={styles.colorPicker}>
      {/* Preview */}
      <div className={styles.preview}>
        <div 
          className={styles.previewSwatch}
          style={{ backgroundColor: previewColor }}
        />
        <div className={styles.previewInfo}>
          <input
            type="text"
            value={hexInput}
            onChange={(e) => handleHexChange(e.target.value)}
            className={styles.hexInput}
            placeholder="#000000"
            maxLength={7}
          />
          <span className={styles.hslDisplay}>
            HSL({Math.round(hsl.h)}, {Math.round(hsl.s)}%, {Math.round(hsl.l)}%)
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className={styles.sliders}>
        {/* Hue */}
        <div className={styles.sliderGroup}>
          <label>
            <span className={styles.sliderLabel}>Hue</span>
            <span className={styles.sliderValue}>{Math.round(hsl.h)}°</span>
          </label>
          <input
            type="range"
            min="0"
            max="360"
            value={hsl.h}
            onChange={(e) => setHsl({ ...hsl, h: Number(e.target.value) })}
            className={`${styles.slider} ${styles.sliderHue}`}
          />
        </div>

        {/* Saturation */}
        <div className={styles.sliderGroup}>
          <label>
            <span className={styles.sliderLabel}>Saturation</span>
            <span className={styles.sliderValue}>{Math.round(hsl.s)}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={hsl.s}
            onChange={(e) => setHsl({ ...hsl, s: Number(e.target.value) })}
            className={styles.slider}
            style={{
              background: `linear-gradient(to right, 
                hsl(${hsl.h}, 0%, ${hsl.l}%), 
                hsl(${hsl.h}, 100%, ${hsl.l}%))`
            }}
          />
        </div>

        {/* Lightness */}
        <div className={styles.sliderGroup}>
          <label>
            <span className={styles.sliderLabel}>Lightness</span>
            <span className={styles.sliderValue}>{Math.round(hsl.l)}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={hsl.l}
            onChange={(e) => setHsl({ ...hsl, l: Number(e.target.value) })}
            className={styles.slider}
            style={{
              background: `linear-gradient(to right, 
                hsl(${hsl.h}, ${hsl.s}%, 0%), 
                hsl(${hsl.h}, ${hsl.s}%, 50%), 
                hsl(${hsl.h}, ${hsl.s}%, 100%))`
            }}
          />
        </div>
      </div>
    </div>
  );
};
