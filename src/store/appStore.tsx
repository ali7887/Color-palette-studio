// src/store/appStore.tsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from 'react';
import type {
  AppState,
  AppAction,
  Gradient,
  SavedPalette,
  Palette,
} from '../types/color.types';
import { createColor, generateShadeScale, generateId } from '../lib/colorMath';
import { generateHarmony } from '../lib/harmonyEngine';

// ============================================================
// HELPERS
// ============================================================

const makeDefaultPalette = (): Palette => {
  const base   = createColor('#6366F1', 'Indigo');
  const colors = generateHarmony(base, 'complementary');
  const shades = generateShadeScale(base);

  return {
    id:          generateId(),
    name:        'My Palette',
    baseColor:   base,
    harmonyType: 'complementary',
    colors,
    shades,
    createdAt:   Date.now(),
    updatedAt:   Date.now(),
  };
};

const makeDefaultGradient = (): Gradient => {
  const base = createColor('#6366F1');
  const comp = createColor('#EC4899');

  return {
    id:        generateId(),
    name:      'Violet Dream',
    type:      'linear',
    angle:     135,
    stops: [
      { id: generateId(), color: base, position: 0   },
      { id: generateId(), color: comp, position: 100 },
    ],
    cssString: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
  };
};

// ============================================================
// INITIAL STATE
// ============================================================

const initialState: AppState = {
  currentView:        'palette',
  activePalette:      makeDefaultPalette(),
  activeGradient:     makeDefaultGradient(),
  savedPalettes:      [],
  savedGradients:     [],
  activePreviewScene: 'dashboard',
};

// ============================================================
// REDUCER
// ============================================================

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };

    case 'SET_ACTIVE_PALETTE':
      return { ...state, activePalette: action.payload };

    case 'SET_ACTIVE_GRADIENT':
      return { ...state, activeGradient: action.payload };

    case 'SAVE_PALETTE': {
      const exists = state.savedPalettes.some(
        (p) => p.id === action.payload.id
      );
      return {
        ...state,
        savedPalettes: exists
          ? state.savedPalettes.map((p) =>
              p.id === action.payload.id ? action.payload : p
            )
          : [...state.savedPalettes, action.payload],
      };
    }

    case 'DELETE_PALETTE':
      return {
        ...state,
        savedPalettes: state.savedPalettes.filter(
          (p) => p.id !== action.payload
        ),
      };

    case 'UPDATE_PALETTE':
      return {
        ...state,
        savedPalettes: state.savedPalettes.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };

    case 'SAVE_GRADIENT': {
      const exists = state.savedGradients.some(
        (g) => g.id === action.payload.id
      );
      return {
        ...state,
        savedGradients: exists
          ? state.savedGradients.map((g) =>
              g.id === action.payload.id ? action.payload : g
            )
          : [...state.savedGradients, action.payload],
      };
    }

    case 'DELETE_GRADIENT':
      return {
        ...state,
        savedGradients: state.savedGradients.filter(
          (g) => g.id !== action.payload
        ),
      };

    case 'SET_PREVIEW_SCENE':
      return { ...state, activePreviewScene: action.payload };

    case 'LOAD_SAVED_DATA':
      return {
        ...state,
        savedPalettes:  action.payload.savedPalettes,
        savedGradients: action.payload.savedGradients,
      };

    default:
      return state;
  }
};

// ============================================================
// CONTEXT + PROVIDER
// ============================================================

interface AppContextValue {
  state:    AppState;
  dispatch: React.Dispatch<AppAction>;
}

export const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'palette-studio-v1';

interface StoredData {
  savedPalettes:  SavedPalette[];
  savedGradients: Gradient[];
}

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // ─── Load from localStorage on mount ───────────────────
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data: StoredData = JSON.parse(raw);
      dispatch({
        type:    'LOAD_SAVED_DATA',
        payload: {
          savedPalettes:  data.savedPalettes  ?? [],
          savedGradients: data.savedGradients ?? [],
        },
      });
    } catch {
      console.warn('[AppStore] Failed to load from localStorage');
    }
  }, []);

  // ─── Persist whenever saved lists change ───────────────
  useEffect(() => {
    try {
      const data: StoredData = {
        savedPalettes:  state.savedPalettes,
        savedGradients: state.savedGradients,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      console.warn('[AppStore] Failed to persist to localStorage');
    }
  }, [state.savedPalettes, state.savedGradients]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// ============================================================
// HOOK
// ============================================================

export const useAppStore = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used within <AppProvider>');
  return ctx;
};
