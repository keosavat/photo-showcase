/**
 * App.tsx — standalone DEMO harness for the PhotoShowcase module.
 *
 * In production the HOST app renders <PhotoShowcaseModule /> with real
 * Google-Sheets data. This file only exists so `npm run dev` shows the module
 * with sample data and logs the callbacks. It is NOT part of the shipped module
 * (import from `src/index.ts` instead).
 */
import PhotoShowcaseModule from './PhotoShowcaseModule';
import type { BrandData, Template } from './types';

const demoBrand: BrandData = {
  profile: {
    storeName: 'Luxe Studios',
    description: 'Premium Photography Services',
    phone: '+856 20 12345678',
    whatsapp: '+856 20 12345678',
    facebook: '@LuxeStudios',
    tiktok: '@LuxeStudios',
    instagram: '@LuxeStudios',
    website: 'www.luxestudios.com',
    address: '123 Vientiane, Laos',
    logoUrl: 'https://placehold.co/150x150/1C1C1E/FFFFFF?text=Luxe',
    qrUrl: 'https://placehold.co/100x100?text=QR',
  },
  settings: {
    watermarkOpacity: 50,
    watermarkPosition: 'bottom-right',
    primaryColor: '#1C1C1E',
    secondaryColor: '#F7E7CE',
  },
};

const demoTemplates: Template[] = [
  {
    id: 'tpl_001',
    name: 'Luxury Passport',
    category: 'Luxury',
    thumbnail: 'https://placehold.co/400x400/1C1C1E/F7E7CE?text=Luxury+Passport',
    properties: { layout: 'passport', backgroundColor: 'primary-graphite', textColor: 'primary-champagne' },
  },
  {
    id: 'tpl_002',
    name: 'Corporate Badge',
    category: 'Corporate',
    thumbnail: 'https://placehold.co/400x400/000080/FFFFFF?text=Corporate',
    properties: { layout: 'landscape', backgroundColor: 'primary-navy', textColor: 'primary-white' },
  },
];

function App() {
  return (
    <PhotoShowcaseModule
      initialBrandData={demoBrand}
      templates={demoTemplates}
      categories={['Luxury', 'Corporate', 'Minimal', 'Social Media', 'Wedding']}
      onSaveBrand={(b) => console.log('[demo] onSaveBrand', b)}
      onExportImage={(url) => console.log('[demo] onExportImage', url.slice(0, 40) + '…')}
    />
  );
}

export default App;
