import type { Palette, Gradient, ExportFormat } from '../types/color.types';

// ============================================================
// CSS VARIABLES OUTPUT
// ============================================================

const generateCSS = (palette: Palette, prefix: string): string => {
  const lines: string[] = [':root {'];

  palette.colors.forEach((color, index) => {
    lines.push(`  --${prefix}-color-${index + 1}: ${color.hex};`);
  });

  lines.push('');
  Object.entries(palette.shades).forEach(([shade, color]) => {
    lines.push(`  --${prefix}-${shade}: ${color.hex};`);
  });

  lines.push('}');
  return lines.join('\n');
};

// ============================================================
// SCSS VARIABLES OUTPUT
// ============================================================

const generateSCSS = (palette: Palette, prefix: string): string => {
  const lines: string[] = ['// Palette: ' + palette.name, ''];

  palette.colors.forEach((color, index) => {
    lines.push(`$${prefix}-color-${index + 1}: ${color.hex};`);
  });

  lines.push('');
  lines.push(`// Shade Scale`);
  Object.entries(palette.shades).forEach(([shade, color]) => {
    lines.push(`$${prefix}-${shade}: ${color.hex};`);
  });

  lines.push('');
  lines.push(`// Map`);
  lines.push(`$${prefix}-shades: (`);
  Object.entries(palette.shades).forEach(([shade, color]) => {
    lines.push(`  '${shade}': ${color.hex},`);
  });
  lines.push(');');

  return lines.join('\n');
};

// ============================================================
// TAILWIND CONFIG OUTPUT
// ============================================================

const generateTailwind = (palette: Palette, prefix: string): string => {
  const shadesObj: Record<string, string> = {};
  Object.entries(palette.shades).forEach(([shade, color]) => {
    shadesObj[shade] = color.hex;
  });

  const shadesStr = Object.entries(shadesObj)
    .map(([k, v]) => `      '${k}': '${v}',`)
    .join('\n');

  return `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        '${prefix}': {
${shadesStr}
        },
      },
    },
  },
};`;
};

// ============================================================
// JSON TOKEN OUTPUT
// ============================================================

const generateJSON = (palette: Palette, prefix: string): string => {
  const tokens: Record<string, unknown> = {
    palette: {
      name: palette.name,
      baseColor: palette.baseColor.hex,
      harmony: palette.harmonyType,
      colors: palette.colors.map((c) => ({
        hex: c.hex,
        rgb: c.rgb,
        hsl: c.hsl,
      })),
      shades: Object.fromEntries(
        Object.entries(palette.shades).map(([k, v]) => [
          `${prefix}-${k}`,
          { value: v.hex, rgb: v.rgb },
        ])
      ),
    },
  };

  return JSON.stringify(tokens, null, 2);
};

// ============================================================
// GRADIENT CSS OUTPUT
// ============================================================

export const generateGradientCSS = (gradient: Gradient): string => {
  return `.gradient-${gradient.name
    .toLowerCase()
    .replace(/\s+/g, '-')} {\n  background: ${gradient.cssString};\n}`;
};

// ============================================================
// MAIN EXPORT FUNCTION
// ============================================================

export const generateTokens = (
  palette: Palette,
  format: ExportFormat,
  prefix: string = 'color'
): string => {
  switch (format) {
    case 'css':
      return generateCSS(palette, prefix);
    case 'scss':
      return generateSCSS(palette, prefix);
    case 'tailwind':
      return generateTailwind(palette, prefix);
    case 'json':
      return generateJSON(palette, prefix);
    default:
      return generateCSS(palette, prefix);
  }
};
