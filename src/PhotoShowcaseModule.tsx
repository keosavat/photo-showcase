/**
 * PhotoShowcaseModule.tsx — the reusable entry point (Phase 2).
 *
 * The host app renders this and feeds Google-Sheets data via props:
 *
 *   <PhotoShowcaseModule
 *     initialBrandData={brand}
 *     templates={templates}
 *     onSaveBrand={(b) => saveBrandToSheets(b)}
 *     onExportImage={(dataUrl) => uploadToDrive(dataUrl)}
 *   />
 */
import React, { useState } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { BrandKit } from './features/brand/BrandKit';
import { EditorWorkspace } from './features/editor/EditorWorkspace';
import { ModuleProvider } from './store/moduleContext';
import type { PhotoShowcaseModuleProps } from './types';

export const PhotoShowcaseModule: React.FC<PhotoShowcaseModuleProps> = ({
  initialBrandData,
  templates,
  categories,
  onSaveBrand,
  onExportImage,
  imgbbApiKey,
  initialPage = 'dashboard',
}) => {
  const [activePage, setActivePage] = useState(initialPage);

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'brand':
        return <BrandKit />;
      case 'templates':
      case 'text':
      case 'frames':
      case 'background':
      case 'editor':
        return <EditorWorkspace />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ModuleProvider
      initialBrandData={initialBrandData}
      templates={templates}
      categories={categories}
      onSaveBrand={onSaveBrand}
      onExportImage={onExportImage}
      imgbbApiKey={imgbbApiKey}
    >
      <MainLayout activeId={activePage} onNavigate={setActivePage}>
        {renderContent()}
      </MainLayout>
    </ModuleProvider>
  );
};

export default PhotoShowcaseModule;
