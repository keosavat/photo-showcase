import { create } from 'zustand';

/** Print-sheet layouts for the ID-photo composer. */
export type SheetLayout = 'sheet' | 'grid6' | 'grid8' | 'single';

interface EditorState {
  /** Uploaded portrait (data URL). */
  photoUrl: string | null;
  layout: SheetLayout;
  bgColor: string;
  brightness: number;
  contrast: number;
  setPhotoUrl: (url: string | null) => void;
  setLayout: (layout: SheetLayout) => void;
  setBgColor: (color: string) => void;
  setBrightness: (brightness: number) => void;
  setContrast: (contrast: number) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  photoUrl: null,
  layout: 'sheet',
  bgColor: '#FFFFFF',
  brightness: 100,
  contrast: 100,
  setPhotoUrl: (photoUrl) => set({ photoUrl }),
  setLayout: (layout) => set({ layout }),
  setBgColor: (bgColor) => set({ bgColor }),
  setBrightness: (brightness) => set({ brightness }),
  setContrast: (contrast) => set({ contrast }),
}));
