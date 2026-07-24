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
    storeName: 'Photo Retouch Studio',
    services: 'ຮັບແຕ່ງຮູບຕິດບັດທຸກປະເພດ',
    description: 'Premium Photography Services',
    phone: '020 9214 6351',
    whatsapp: '020 9214 6351',
    facebook: 'Photo Retouch',
    tiktok: 'photoretouch89',
    line: 'photoretouch',
    instagram: '@photoretouch',
    website: 'www.photoretouch.la',
    address: 'ນະຄອນຫຼວງວຽງຈັນ, ລາວ',
    logoUrl: 'https://placehold.co/150x150/0F766E/FFFFFF?text=PR',
    qrUrl: 'https://placehold.co/100x100?text=QR',
  },
  settings: {
    watermarkOpacity: 50,
    watermarkPosition: 'bottom-right',
    primaryColor: '#0F766E',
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
