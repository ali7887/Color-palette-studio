import styles from './ColorPickerPanel.module.css';

interface ColorPickerPanelProps {
  hsl: { h: number; s: number; l: number };
  hex: string;
  onChange: (hsl: { h: number; s: number; l: number }) => void;
  onHexChange: (hex: string) => void;
}

export const ColorPickerPanel = ({
  hsl,
  hex,
  onChange,
  onHexChange,
}: ColorPickerPanelProps) => {
  const colorStyle = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  // Gradient پس‌زمینه اسلایدرها
  const hueGradient = `linear-gradient(to right,
    hsl(0,${hsl.s}%,${hsl.l}%),
    hsl(30,${hsl.s}%,${hsl.l}%),
    hsl(60,${hsl.s}%,${hsl.l}%),
    hsl(120,${hsl.s}%,${hsl.l}%),
    hsl(180,${hsl.s}%,${hsl.l}%),
    hsl(240,${hsl.s}%,${hsl.l}%),
    hsl(300,${hsl.s}%,${hsl.l}%),
    hsl(360,${hsl.s}%,${hsl.l}%)
  )`;

  const satGradient = `linear-gradient(to right,
    hsl(${hsl.h}, 0%, ${hsl.l}%),
    hsl(${hsl.h}, 100%, ${hsl.l}%)
  )`;

  const lightGradient = `linear-gradient(to right,
    hsl(${hsl.h}, ${hsl.s}%, 0%),
    hsl(${hsl.h}, ${hsl.s}%, 50%),
    hsl(${hsl.h}, ${hsl.s}%, 100%)
  )`;

  const sliders = [
    {
      id: 'hue',
      label: 'HUE',
      value: hsl.h,
      min: 0,
      max: 360,
      unit: '°',
      gradient: hueGradient,
      onChange: (v: number) => onChange({ ...hsl, h: v }),
    },
    {
      id: 'saturation',
      label: 'SATURATION',
      value: hsl.s,
      min: 0,
      max: 100,
      unit: '%',
      gradient: satGradient,
      onChange: (v: number) => onChange({ ...hsl, s: v }),
    },
    {
      id: 'lightness',
      label: 'LIGHTNESS',
      value: hsl.l,
      min: 0,
      max: 100,
      unit: '%',
      gradient: lightGradient,
      onChange: (v: number) => onChange({ ...hsl, l: v }),
    },
  ];

  return (
    <div className={styles.panel}>
      {/* ردیف بالا: Preview + HEX Input */}
      <div className={styles.topRow}>
        {/* Preview بزرگ */}
        <div className={styles.previewWrapper}>
          <div
            className={styles.preview}
            style={{ background: colorStyle }}
          />
          {/* حلقه رنگی ظریف دور preview */}
          <div
            className={styles.previewRing}
            style={{ boxShadow: `0 0 0 3px ${colorStyle}33` }}
          />
        </div>

        {/* HEX Input */}
        <div className={styles.hexWrapper}>
          <label className={styles.inputLabel}>HEX COLOR</label>
          <div className={styles.hexInputRow}>
            <span className={styles.hexPrefix}>#</span>
            <input
              className={styles.hexInput}
              type="text"
              value={hex.replace('#', '')}
              onChange={(e) => onHexChange('#' + e.target.value)}
              maxLength={6}
              spellCheck={false}
            />
          </div>
          {/* نوار رنگ زنده زیر input */}
          <div
            className={styles.hexColorBar}
            style={{ background: colorStyle }}
          />
        </div>
      </div>

      {/* اسلایدرها */}
      <div className={styles.sliders}>
        {sliders.map((slider) => (
          <div key={slider.id} className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>{slider.label}</span>
              <span className={styles.sliderValue}>
                {slider.value}
                {slider.unit}
              </span>
            </div>
            <div className={styles.sliderTrackWrapper}>
              <div
                className={styles.sliderTrack}
                style={{ background: slider.gradient }}
              />
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                value={slider.value}
                onChange={(e) => slider.onChange(Number(e.target.value))}
                className={styles.sliderInput}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
