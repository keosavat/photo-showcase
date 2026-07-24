import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { useModule } from '@/store/moduleContext';

/** One ID-photo cell (portrait 3:4). Repeats the uploaded photo. */
const Cell: React.FC<{ src: string | null; brightness: number; contrast: number; className?: string }> = ({
  src,
  brightness,
  contrast,
  className,
}) => (
  <div className={'bg-white overflow-hidden border border-gray-200 ' + (className || '')}>
    {src ? (
      <img
        src={src}
        alt="id"
        className="w-full h-full object-cover"
        style={{ filter: `brightness(${brightness}%) contrast(${contrast}%)` }}
        crossOrigin="anonymous"
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs bg-gray-50">
        ອັບຮູບ / Upload
      </div>
    )}
  </div>
);

/**
 * IdSheet — composes the uploaded portrait into a print-ready ID-photo sheet
 * (big preview + grid of copies + studio branding), like the reference samples.
 * Captured by html-to-image on export (id="id-sheet").
 */
export const IdSheet: React.FC = () => {
  const { photoUrl, layout, bgColor, brightness, contrast } = useEditorStore();
  const { brand } = useModule();
  const p = brand.profile;
  const primary = brand.settings.primaryColor || '#0f766e';
  const gridCount = layout === 'grid8' ? 8 : 6;

  const grid = (n: number) => (
    <div className="grid grid-cols-2 gap-2">
      {Array.from({ length: n }).map((_, i) => (
        <Cell key={i} src={photoUrl} brightness={brightness} contrast={contrast} className="aspect-[3/4]" />
      ))}
    </div>
  );

  return (
    <div
      id="id-sheet"
      className="w-[440px] max-w-full mx-auto p-4 rounded-lg shadow-float"
      style={{ backgroundColor: bgColor }}
    >
      {layout === 'single' && (
        <Cell src={photoUrl} brightness={brightness} contrast={contrast} className="aspect-[3/4] w-full" />
      )}

      {layout === 'sheet' && (
        <div className="flex gap-3">
          <div className="flex-1">
            <Cell src={photoUrl} brightness={brightness} contrast={contrast} className="aspect-[3/4] w-full" />
          </div>
          <div className="flex-1">{grid(gridCount)}</div>
        </div>
      )}

      {(layout === 'grid6' || layout === 'grid8') && grid(gridCount)}

      {/* Studio branding footer (from Brand Kit) */}
      <div
        className="mt-3 rounded-md px-3 py-2 flex items-center gap-3 text-white"
        style={{ backgroundColor: primary }}
      >
        {p.logoUrl ? (
          <img
            src={p.logoUrl}
            alt="logo"
            className="h-9 w-9 rounded object-cover bg-white shrink-0"
            crossOrigin="anonymous"
          />
        ) : null}
        <div className="leading-tight min-w-0">
          <div className="font-semibold text-sm truncate">{p.storeName || 'Studio'}</div>
          <div className="text-xs opacity-90 truncate">ຮູບຕິດບັດ · {p.phone || ''}</div>
        </div>
      </div>
    </div>
  );
};
