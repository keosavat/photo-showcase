/**
 * moduleContext.tsx — injects host-provided data (brand, templates) and callbacks
 * into the module tree so features (BrandKit, TemplateList) stay prop-drill free.
 */
import React, { createContext, useContext, useMemo, useState } from 'react';
import type { BrandData, Template } from '@/types';
import { emptyBrandData } from '@/types';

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
  const [brand, setBrand] = useState<BrandData>(initialBrandData ?? emptyBrandData);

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
      onSaveBrand,
      onExportImage,
      imgbbApiKey,
    }),
    [brand, templates, derivedCategories, onSaveBrand, onExportImage, imgbbApiKey],
  );

  return <ModuleContext.Provider value={value}>{children}</ModuleContext.Provider>;
};

export function useModule(): ModuleContextValue {
  const ctx = useContext(ModuleContext);
  if (!ctx) throw new Error('useModule must be used within <ModuleProvider> (PhotoShowcaseModule)');
  return ctx;
}
