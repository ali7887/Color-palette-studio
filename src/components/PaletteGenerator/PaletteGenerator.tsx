import { useState, useCallback } from 'react';
import { ColorPickerPanel } from './ColorPickerPanel';
import { ColorInfo } from './ColorInfo';
import styles from './PaletteGenerator.module.css';

// ── توابع کمکی ──────────────────────────────────────────────────────────────

const hslToHex = (h: number, s: number, l: number): string => {
  const sl = s / 100;
  const ll = l / 100;
  const a = sl * Math.min(ll, 1 - ll);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = ll - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

const hexToHsl = (hex: string): { h: number; s: number; l: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 220, s: 80, l: 50 };
  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 25, g: 93, b: 230 };
};

// ── تولید سایه‌ها ─────────────────────────────────────────────────────────────

interface Shade {
  name: string;
  l: number;
  hex: string;
  hsl: string;
  textColor: string;
}

const generateShades = (h: number, s: number): Shade[] => {
  const stops = [
    { name: '50',  l: 97 },
    { name: '100', l: 93 },
    { name: '200', l: 86 },
    { name: '300', l: 74 },
    { name: '400', l: 62 },
    { name: '500', l: 50 },
    { name: '600', l: 40 },
    { name: '700', l: 32 },
    { name: '800', l: 24 },
    { name: '900', l: 16 },
    { name: '950', l: 10 },
  ];

  return stops.map((stop) => ({
    name: stop.name,
    l: stop.l,
    hex: hslToHex(h, s, stop.l),
    hsl: `hsl(${h}, ${s}%, ${stop.l}%)`,
    textColor: stop.l > 55 ? 'hsl(0, 0%, 12%)' : 'hsl(0, 0%, 97%)',
  }));
};

// ── تولید رنگ‌های هارمونیک ────────────────────────────────────────────────────

interface HarmonyColor {
  name: string;
  h: number;
  hex: string;
  hsl: string;
}

type HarmonyMode = 'complementary' | 'triadic' | 'analogous' | 'split' | 'tetradic';

const generateHarmony = (
  h: number,
  s: number,
  l: number,
  mode: HarmonyMode
): HarmonyColor[] => {
  const offsets: Record<HarmonyMode, { name: string; offset: number }[]> = {
    complementary: [
      { name: 'Base', offset: 0 },
      { name: 'Complement', offset: 180 },
    ],
    triadic: [
      { name: 'Base', offset: 0 },
      { name: 'Triad 1', offset: 120 },
      { name: 'Triad 2', offset: 240 },
    ],
    analogous: [
      { name: 'Base', offset: 0 },
      { name: 'Analog -30°', offset: -30 },
      { name: 'Analog +30°', offset: 30 },
      { name: 'Analog -60°', offset: -60 },
      { name: 'Analog +60°', offset: 60 },
    ],
    split: [
      { name: 'Base', offset: 0 },
      { name: 'Split 1', offset: 150 },
      { name: 'Split 2', offset: 210 },
    ],
    tetradic: [
      { name: 'Base', offset: 0 },
      { name: 'Tetrad 1', offset: 90 },
      { name: 'Tetrad 2', offset: 180 },
      { name: 'Tetrad 3', offset: 270 },
    ],
  };

  return offsets[mode].map(({ name, offset }) => {
    const newH = ((h + offset) % 360 + 360) % 360;
    return {
      name,
      h: newH,
      hex: hslToHex(newH, s, l),
      hsl: `hsl(${newH}, ${s}%, ${l}%)`,
    };
  });
};

// ── کامپوننت اصلی ────────────────────────────────────────────────────────────

export const PaletteGenerator = () => {
  const [hsl, setHsl] = useState({ h: 220, s: 80, l: 50 });
  const [hex, setHex] = useState(() => hslToHex(220, 80, 50));
  const [harmonyMode, setHarmonyMode] = useState<HarmonyMode>('complementary');
  const [copiedShade, setCopiedShade] = useState<string | null>(null);
  const [copiedHarmony, setCopiedHarmony] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'shades' | 'harmony'>('shades');

  // ── هندلرها ────────────────────────────────────────────────────────────────

  const handleHslChange = useCallback((newHsl: { h: number; s: number; l: number }) => {
    setHsl(newHsl);
    setHex(hslToHex(newHsl.h, newHsl.s, newHsl.l));
  }, []);

  const handleHexChange = useCallback((newHex: string) => {
    setHex(newHex);
    if (/^#[0-9a-f]{6}$/i.test(newHex)) {
      setHsl(hexToHsl(newHex));
    }
  }, []);

  const copyShade = (value: string, id: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedShade(id);
      setTimeout(() => setCopiedShade(null), 1600);
    });
  };

  const copyHarmony = (value: string, id: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedHarmony(id);
      setTimeout(() => setCopiedHarmony(null), 1600);
    });
  };

  // ── داده‌های محاسبه‌شده ────────────────────────────────────────────────────

  const shades = generateShades(hsl.h, hsl.s);
  const harmonyColors = generateHarmony(hsl.h, hsl.s, hsl.l, harmonyMode);
  const rgb = hexToRgb(hex);

  const harmonyModes: { key: HarmonyMode; label: string }[] = [
    { key: 'complementary', label: 'Complementary' },
    { key: 'triadic',       label: 'Triadic' },
    { key: 'analogous',     label: 'Analogous' },
    { key: 'split',         label: 'Split' },
    { key: 'tetradic',      label: 'Tetradic' },
  ];

  // ── رندر ──────────────────────────────────────────────────────────────────

  return (
    <div className={styles.page}>

      {/* ستون چپ: Color Picker + ColorInfo */}
      <aside className={styles.leftPanel}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Color Picker</h2>
          <ColorPickerPanel
            hsl={hsl}
            hex={hex}
            onChange={handleHslChange}
            onHexChange={handleHexChange}
          />
        </div>

        <div className={styles.card}>
          <ColorInfo hex={hex} hsl={hsl} rgb={rgb} />
        </div>
      </aside>

      {/* ستون راست: Tabs + Shades / Harmony */}
      <main className={styles.rightPanel}>

        {/* Tab Bar */}
        <div className={styles.tabBar}>
          <button
            className={`${styles.tab} ${activeTab === 'shades' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('shades')}
          >
            <span className={styles.tabIcon}>▦</span>
            Shades Scale
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'harmony' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('harmony')}
          >
            <span className={styles.tabIcon}>◎</span>
            Harmony
          </button>
        </div>

        {/* ── Tab: Shades ── */}
        {activeTab === 'shades' && (
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Shade Scale</h2>
              <span className={styles.cardBadge}>11 stops</span>
            </div>

            <div className={styles.shadesGrid}>
              {shades.map((shade) => (
                <button
                  key={shade.name}
                  className={`${styles.shadeCell} ${
                    copiedShade === shade.name ? styles.shadeCopied : ''
                  }`}
                  style={{
                    background: shade.hsl,
                    color: shade.textColor,
                  }}
                  onClick={() => copyShade(shade.hex, shade.name)}
                  title={`Copy ${shade.hex}`}
                >
                  <span className={styles.shadeName}>{shade.name}</span>
                  <span className={styles.shadeHex}>
                    {copiedShade === shade.name ? '✓ Copied' : shade.hex.toUpperCase()}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Tab: Harmony ── */}
        {activeTab === 'harmony' && (
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Color Harmony</h2>
            </div>

            {/* Harmony Mode Selector */}
            <div className={styles.harmonyModes}>
              {harmonyModes.map((mode) => (
                <button
                  key={mode.key}
                  className={`${styles.modeBtn} ${
                    harmonyMode === mode.key ? styles.modeBtnActive : ''
                  }`}
                  onClick={() => setHarmonyMode(mode.key)}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {/* Harmony Colors */}
            <div className={styles.harmonyGrid}>
              {harmonyColors.map((color, i) => (
                <button
                  key={i}
                  className={`${styles.harmonyCard} ${
                    copiedHarmony === `${i}` ? styles.harmonyCopied : ''
                  }`}
                  onClick={() => copyHarmony(color.hex, `${i}`)}
                  title={`Copy ${color.hex}`}
                >
                  <div
                    className={styles.harmonyPreview}
                    style={{ background: color.hsl }}
                  />
                  <div className={styles.harmonyInfo}>
                    <span className={styles.harmonyName}>{color.name}</span>
                    <span className={styles.harmonyHex}>
                      {copiedHarmony === `${i}` ? '✓ Copied' : color.hex.toUpperCase()}
                    </span>
                    <span className={styles.harmonyHsl}>
                      H: {color.h}°
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
