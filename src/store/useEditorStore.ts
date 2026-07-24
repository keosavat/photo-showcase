import { create } from 'zustand';
import type { PreviewFormat } from '@/preview/PreviewEngine';

interface EditorState {
  format: PreviewFormat;
  bgColor: string;
  brightness: number;
  contrast: number;
  setFormat: (format: PreviewFormat) => void;
  setBgColor: (color: string) => void;
  setBrightness: (brightness: number) => void;
  setContrast: (contrast: number) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  format: 'square',
  bgColor: '#FFFFFF',
  brightness: 100,
  contrast: 100,
  setFormat: (format) => set({ format }),
  setBgColor: (bgColor) => set({ bgColor }),
  setBrightness: (brightness) => set({ brightness }),
  setContrast: (contrast) => set({ contrast }),
}));
