/**
 * types.ts — Public interface for the PhotoShowcase module (Phase 2 integration).
 * The host application (e.g. the DAMS Google Sheets app) feeds data via props and
 * listens for changes via callbacks. See HANDOFF.md.
 */

/** Brand profile — store identity fetched from the host DB (Google Sheets). */
export interface BrandProfile {
  storeName: string;
  /** Short services line, e.g. "ຮັບແຕ່ງຮູບຕິດບັດທຸກປະເພດ". */
  services?: string;
  description?: string;
  phone?: string;
  whatsapp?: string;
  facebook?: string;
  tiktok?: string;
  line?: string;
  instagram?: string;
  website?: string;
  address?: string;
  /** Public URL of the logo image (hosted on ImgBB / Drive, not stored in Sheets). */
  logoUrl?: string;
  qrUrl?: string;
}

export interface BrandSettings {
  watermarkOpacity: number;
  watermarkPosition: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  primaryColor: string;
  secondaryColor: string;
}

export interface BrandData {
  profile: BrandProfile;
  settings: BrandSettings;
}

/** A design template fetched from the host DB. */
export interface Template {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  properties: Record<string, unknown>;
}

/**
 * Props for <PhotoShowcaseModule />. Everything is optional so the module can also
 * run standalone (App.tsx demo harness supplies defaults).
 */
export interface PhotoShowcaseModuleProps {
  /** Initial brand data from the host DB. */
  initialBrandData?: BrandData;
  /** Templates from the host DB. */
  templates?: Template[];
  /** Optional explicit category list; derived from templates when omitted. */
  categories?: string[];
  /** Fired when the user saves the Brand Kit. Host persists to Google Sheets. */
  onSaveBrand?: (brand: BrandData) => void | Promise<void>;
  /** Fired with the exported image data URL (host may upload/store it). */
  onExportImage?: (dataUrl: string) => void | Promise<void>;
  /** ImgBB API key (overrides VITE_IMGBB_KEY). Used to upload logos. */
  imgbbApiKey?: string;
  /** Which page to show first: 'dashboard' | 'brand' | 'templates' | 'editor'. */
  initialPage?: string;
}

/** Sensible empty brand used when the host provides none. */
export const emptyBrandData: BrandData = {
  profile: {
    storeName: '',
    description: '',
    phone: '',
    facebook: '',
    logoUrl: '',
    qrUrl: '',
  },
  settings: {
    watermarkOpacity: 50,
    watermarkPosition: 'bottom-right',
    primaryColor: '#1C1C1E',
    secondaryColor: '#F7E7CE',
  },
};
