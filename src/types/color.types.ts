// src/types/color.types.ts
// ============================================================
// CORE COLOR TYPES
// ============================================================

export interface RGB {
  r: number; // 0–255
  g: number; // 0–255
  b: number; // 0–255
}

export interface HSL {
  h: number; // 0–360
  s: number; // 0–100
  l: number; // 0–100
}

export interface HSV {
  h: number; // 0–360
  s: number; // 0–100
  v: number; // 0–100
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
  id:     string;
  hex:    string;
  rgb:    RGB;
  hsl:    HSL;
  hsv:    HSV;
  lab:    LAB;
  name:   string;
  locked: boolean;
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

export interface PaletteShades {
  [key: string]: Color;
}

export interface Palette {
  id:          string;
  name:        string;
  baseColor:   Color;
  harmonyType: HarmonyType;
  colors:      Color[];
  shades:      Color[]; // ← آرایه برای سازگاری با generateShadeScale
  createdAt:   number;
  updatedAt:   number;
}

export interface SavedPalette extends Palette {
  tags:       string[];
  isFavorite: boolean;
}

// ============================================================
// GRADIENT TYPES
// ============================================================

export type GradientType = 'linear' | 'radial' | 'conic';

export interface GradientStop {
  id:       string;
  color:    Color;
  position: number; // 0–100
}

export interface Gradient {
  id:        string;
  name:      string;
  type:      GradientType;
  stops:     GradientStop[];
  angle:     number;   // 0–360 (برای linear)
  cssString: string;
}

// ============================================================
// ACCESSIBILITY TYPES
// ============================================================

export type ContrastResult = 'pass' | 'fail';

export interface WCAGResult {
  ratio:      number;
  AA_normal:  ContrastResult;
  AA_large:   ContrastResult;
  AAA_normal: ContrastResult;
  AAA_large:  ContrastResult;
  score:      'excellent' | 'good' | 'poor' | 'fail';
}

export interface AccessibilityCheck {
  foreground: Color;
  background: Color;
  wcag:       WCAGResult;
}

// ============================================================
// EXPORT TYPES
// ============================================================

export type ExportFormat = 'css' | 'tailwind' | 'scss' | 'json';

export interface ExportOptions {
  format:           ExportFormat;
  includeShades:    boolean;
  includeGradients: boolean;
  prefix:           string;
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
  | 'contrast'
  | 'export'
  | 'vault';

export interface AppState {
  currentView:        AppView;
  activePalette:      Palette | null;
  activeGradient:     Gradient | null;
  savedPalettes:      SavedPalette[];
  savedGradients:     Gradient[];
  activePreviewScene: PreviewScene;
}

export type AppAction =
  | { type: 'SET_VIEW';           payload: AppView }
  | { type: 'SET_ACTIVE_PALETTE'; payload: Palette }
  | { type: 'SET_ACTIVE_GRADIENT'; payload: Gradient }
  | { type: 'SAVE_PALETTE';       payload: SavedPalette }
  | { type: 'DELETE_PALETTE';     payload: string }
  | { type: 'UPDATE_PALETTE';     payload: SavedPalette }
  | { type: 'SAVE_GRADIENT';      payload: Gradient }
  | { type: 'DELETE_GRADIENT';    payload: string }
  | { type: 'SET_PREVIEW_SCENE';  payload: PreviewScene }
  | {
      type: 'LOAD_SAVED_DATA';
      payload: Pick<AppState, 'savedPalettes' | 'savedGradients'>;
    };


    // src/types/color.types.ts

// ... سایر تایپ‌ها ...

export type WCAGLevel = 'AA' | 'AAA';

export interface WCAGCompliance {
  normalText: boolean;
  largeText: boolean;
  uiComponents: boolean;
}
