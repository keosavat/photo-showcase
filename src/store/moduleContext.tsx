/**
 * moduleContext.tsx — injects host-provided data (brand, templates) and callbacks
 * into the module tree so features (BrandKit, TemplateList) stay prop-drill free.
 *
 * Persistence:
 *  - localStorage (survives page refresh, per browser).
 *  - When embedded (iframe), it also talks to the host (DAMS) via postMessage so
 *    the brand can be saved to / loaded from Google Sheets.
 */
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { BrandData, Template } from '@/types';
import { emptyBrandData } from '@/types';

const LS_KEY = 'photoshowcase.brand';
const isEmbedded = typeof window !== 'undefined' && !!window.parent && window.parent !== window;

function loadLocal(): BrandData | null {
  try {
    const s = localStorage.getItem(LS_KEY);
    return s ? (JSON.parse(s) as BrandData) : null;
  } catch {
    return null;
  }
}
function saveLocal(b: BrandData) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(b));
  } catch {
    /* ignore quota errors */
  }
}

interface ModuleContextValue {
  brand: BrandData;
  setBrand: (b: BrandData) => void;
  templates: Template[];
  categories: string[];
  onSaveBrand?: (brand: BrandData) => void | Promise<void>;
  onExportImage?: (dataUrl: string) => void | Promise<void>;
  imgbbApiKey?: string;
}

const ModuleContext = createContext<ModuleContextValue | null>(null);

export interface ModuleProviderProps {
  initialBrandData?: BrandData;
  templates?: Template[];
  categories?: string[];
  onSaveBrand?: (brand: BrandData) => void | Promise<void>;
  onExportImage?: (dataUrl: string) => void | Promise<void>;
  imgbbApiKey?: string;
  children: React.ReactNode;
}

export const ModuleProvider: React.FC<ModuleProviderProps> = ({
  initialBrandData,
  templates = [],
  categories,
  onSaveBrand,
  onExportImage,
  imgbbApiKey,
  children,
}) => {
  const [brand, setBrandState] = useState<BrandData>(
    () => loadLocal() ?? initialBrandData ?? emptyBrandData,
  );

  // When embedded, ask the host (DAMS) for the saved brand and listen for the reply.
  useEffect(() => {
    if (!isEmbedded) return;
    function onMsg(ev: MessageEvent) {
      const m = (ev.data || {}) as { type?: string; data?: BrandData };
      if (m.type === 'brand:data' && m.data) {
        setBrandState(m.data);
        saveLocal(m.data);
      }
    }
    window.addEventListener('message', onMsg);
    try {
      window.parent.postMessage({ type: 'brand:get' }, '*');
    } catch {
      /* ignore */
    }
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const persist = (b: BrandData) => {
    saveLocal(b);
    if (isEmbedded) {
      try {
        window.parent.postMessage({ type: 'brand:save', data: b }, '*');
      } catch {
        /* ignore */
      }
    }
  };

  const setBrand = (b: BrandData) => {
    setBrandState(b);
    persist(b);
  };

  // Composed save: persist locally + to host, then call the host-provided callback.
  const handleSaveBrand = async (b: BrandData) => {
    setBrand(b);
    if (onSaveBrand) await onSaveBrand(b);
  };

  const derivedCategories = useMemo(() => {
    if (categories && categories.length) return categories;
    return Array.from(new Set(templates.map((t) => t.category))).filter(Boolean);
  }, [categories, templates]);

  const value = useMemo<ModuleContextValue>(
    () => ({
      brand,
      setBrand,
      templates,
      categories: derivedCategories,
      onSaveBrand: handleSaveBrand,
      onExportImage,
      imgbbApiKey,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [brand, templates, derivedCategories, onExportImage, imgbbApiKey],
  );

  return <ModuleContext.Provider value={value}>{children}</ModuleContext.Provider>;
};

export function useModule(): ModuleContextValue {
  const ctx = useContext(ModuleContext);
  if (!ctx) throw new Error('useModule must be used within <ModuleProvider> (PhotoShowcaseModule)');
  return ctx;
}
