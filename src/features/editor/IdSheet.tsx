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

/** Small social/contact chip; renders nothing when the value is empty. */
const Chip: React.FC<{ bg: string; label: string; value?: string }> = ({ bg, label, value }) =>
  value ? (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium text-white"
      style={{ backgroundColor: bg }}
    >
      <span className="font-bold">{label}</span>
      <span className="opacity-95">{value}</span>
    </span>
  ) : null;

/**
 * IdSheet — composes the uploaded portrait into a print-ready ID-photo sheet
 * (big preview + grid of copies + studio branding + QR), like the reference samples.
 * Captured by html-to-image on export (id="id-sheet").
 */
export const IdSheet: React.FC = () => {
  const { photoUrl, layout, bgColor, brightness, contrast } = useEditorStore();
  const { brand } = useModule();
  const p = brand.profile;
  const primary = brand.settings.primaryColor || '#0f766e';
  const gridCount = layout === 'grid8' ? 8 : 6;

  // Auto QR from the most "linkable" field. Uses a QR image API (CORS-enabled).
  const qrData = p.website || p.facebook || p.whatsapp || p.phone || p.storeName;
  const qrUrl = qrData
    ? `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=0&data=${encodeURIComponent(qrData)}`
    : '';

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

      {/* Studio branding footer (from Brand Kit) — premium, shows all details + QR */}
      <div
        className="mt-3 rounded-xl px-4 py-3 text-white shadow-lg"
        style={{ background: `linear-gradient(135deg, ${primary}, color-mix(in srgb, ${primary} 55%, #000))` }}
      >
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              {p.logoUrl ? (
                <img
                  src={p.logoUrl}
                  alt="logo"
                  className="h-14 w-14 rounded-lg object-cover bg-white p-0.5 shrink-0"
                  crossOrigin="anonymous"
                />
              ) : null}
              <div className="min-w-0">
                <div className="text-base font-bold leading-tight truncate">{p.storeName || 'Studio'}</div>
                {p.services ? <div className="text-[11px] opacity-95 truncate">{p.services}</div> : null}
                {p.address ? <div className="text-[10px] opacity-85 truncate">📍 {p.address}</div> : null}
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <Chip bg="rgba(255,255,255,0.18)" label="☎" value={p.phone} />
              <Chip bg="#25D366" label="WhatsApp" value={p.whatsapp} />
              <Chip bg="#1877F2" label="Facebook" value={p.facebook} />
              <Chip bg="#111827" label="TikTok" value={p.tiktok} />
              <Chip bg="#06C755" label="LINE" value={p.line} />
            </div>
          </div>
          {qrUrl ? (
            <img
              src={qrUrl}
              alt="QR"
              className="h-20 w-20 rounded-md bg-white p-1 shrink-0"
              crossOrigin="anonymous"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
