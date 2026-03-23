// ============================================================
// CORE COLOR TYPES
// ============================================================

export interface RGB {
  r: number; // 0-255
  g: number; // 0-255
  b: number; // 0-255
}

export interface HSL {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export interface HSB {
  h: number; // 0-360
  s: number; // 0-100
  b: number; // 0-100
}

export interface CMYK {
  c: number; // 0-100
  m: number; // 0-100
  y: number; // 0-100
  k: number; // 0-100
}

export interface LAB {
  l: number;
  a: number;
  b: number;
}

// ============================================================
// MAIN COLOR MODEL
// ============================================================

export interface Color {
  id: string;
  hex: string;
  rgb: RGB;
  hsl: HSL;
  name?: string;
}

// ============================================================
// PALETTE TYPES
// ============================================================

export type HarmonyType =
  | 'complementary'
  | 'split-complementary'
  | 'triadic'
  | 'tetradic'
  | 'analogous'
  | 'monochromatic';

export type ShadeScale =
  | '50'
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'
  | '950';

export interface PaletteShades {
  [key: string]: Color;
}

export interface Palette {
  id: string;
  name: string;
  baseColor: Color;
  harmonyType: HarmonyType;
  colors: Color[];
  shades: PaletteShades;
  createdAt: number;
  updatedAt: number;
}

export interface SavedPalette extends Palette {
  tags: string[];
  isFavorite: boolean;
}

// ============================================================
// GRADIENT TYPES
// ============================================================

export type GradientType = 'linear' | 'radial' | 'conic';

export interface GradientStop {
  id: string;
  color: Color;
  position: number; // 0-100 (percentage)
}

export interface Gradient {
  id: string;
  name: string;
  type: GradientType;
  stops: GradientStop[];
  angle: number; // for linear gradients (0-360)
  cssString: string;
}

// ============================================================
// ACCESSIBILITY TYPES
// ============================================================

export type WCAGLevel = 'AA' | 'AAA';
export type WCAGSize = 'normal' | 'large';
export type ContrastResult = 'pass' | 'fail';

export interface WCAGResult {
  ratio: number;
  AA_normal: ContrastResult;
  AA_large: ContrastResult;
  AAA_normal: ContrastResult;
  AAA_large: ContrastResult;
  score: 'excellent' | 'good' | 'poor' | 'fail';
}

export interface AccessibilityCheck {
  foreground: Color;
  background: Color;
  wcag: WCAGResult;
}

// ============================================================
// EXPORT TYPES
// ============================================================

export type ExportFormat = 'css' | 'tailwind' | 'scss' | 'json';

export interface ExportOptions {
  format: ExportFormat;
  includeShades: boolean;
  includeGradients: boolean;
  prefix: string;
}

// ============================================================
// PREVIEW THEATER TYPES
// ============================================================

export type PreviewScene =
  | 'dashboard'
  | 'landing'
  | 'mobile'
  | 'ecommerce'
  | 'datatable';

// ============================================================
// APP STATE TYPES
// ============================================================

export type AppView =
  | 'palette'
  | 'gradient'
  | 'accessibility'
  | 'preview'
  | 'export'
  | 'vault';

export interface AppState {
  currentView: AppView;
  activePalette: Palette | null;
  activeGradient: Gradient | null;
  savedPalettes: SavedPalette[];
  savedGradients: Gradient[];
  activePreviewScene: PreviewScene;
  isDarkMode: boolean;
}

export type AppAction =
  | { type: 'SET_VIEW'; payload: AppView }
  | { type: 'SET_ACTIVE_PALETTE'; payload: Palette }
  | { type: 'SET_ACTIVE_GRADIENT'; payload: Gradient }
  | { type: 'SAVE_PALETTE'; payload: SavedPalette }
  | { type: 'DELETE_PALETTE'; payload: string }
  | { type: 'UPDATE_PALETTE'; payload: SavedPalette }
  | { type: 'SAVE_GRADIENT'; payload: Gradient }
  | { type: 'DELETE_GRADIENT'; payload: string }
  | { type: 'SET_PREVIEW_SCENE'; payload: PreviewScene }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'LOAD_SAVED_DATA'; payload: Pick<AppState, 'savedPalettes' | 'savedGradients'> };
