import React from 'react';
import { cn } from '@/utils/cn';

export type PreviewFormat = 
  | 'square' 
  | 'portrait' 
  | 'landscape' 
  | 'story' 
  | 'facebook' 
  | 'instagram' 
  | 'tiktok' 
  | 'printA4';

export interface PreviewEngineProps {
  format: PreviewFormat;
  config: {
    backgroundColor: string;
    brightness: number;
    contrast: number;
    // Claude Hook: Extend with more rendering properties (Logo, Text, etc.)
  };
}

const formatAspectRatios: Record<PreviewFormat, string> = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-video',
  story: 'aspect-[9/16]',
  facebook: 'aspect-[1.91/1]',
  instagram: 'aspect-square',
  tiktok: 'aspect-[9/16]',
  printA4: 'aspect-[1/1.414]'
};

export const PreviewEngine: React.FC<PreviewEngineProps> = ({ format, config }) => {
  const aspectRatioClass = formatAspectRatios[format] || 'aspect-square';

  return (
    <div 
      className={cn(
        "relative w-full max-w-sm max-h-[80vh] shadow-float rounded-xl overflow-hidden transition-all duration-500", 
        aspectRatioClass
      )}
      style={{
        backgroundColor: config.backgroundColor,
        filter: `brightness(${config.brightness}%) contrast(${config.contrast}%)`
      }}
    >
      {/* Background Layer */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <span className="text-4xl font-bold rotate-45 select-none">Preview</span>
      </div>

      {/* Content Layers (Mocked for Phase 1) */}
      <div className="relative w-full h-full flex flex-col p-6 z-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-foreground/50 mb-auto">
          {format} format
        </div>
        
        {/* Placeholder for uploaded image */}
        <div className="bg-muted/50 border border-border/50 rounded-lg w-full h-1/2 flex items-center justify-center mb-4 backdrop-blur-sm">
           <span className="text-muted-foreground text-sm">Image Placeholder</span>
        </div>

        {/* Watermark / Logo Area */}
        <div className="mt-auto self-end">
           <div className="h-8 w-8 bg-foreground/20 rounded-full flex items-center justify-center">
             <span className="text-[8px] font-bold">LOGO</span>
           </div>
        </div>
      </div>
    </div>
  );
};
