# Placeholder Map

This document maps all the UI placeholders to the backend features Claude needs to implement in Phase 2.

## Global Placeholders
- **Authentication**: `src/layouts/Header.tsx` (Profile Avatar dropdown) -> Connect to Auth Provider.

## Editor Placeholders
- **Export Engine**: `src/features/editor/TopBar.tsx` (Export/Download buttons) -> Connect to canvas rendering backend.
- **AI Processing**: `src/features/editor/PropertiesPanel.tsx` (Remove Background, Auto Layout buttons) -> Connect to AI API.
- **Save State**: `src/features/editor/TopBar.tsx` (Save/Undo/Redo) -> Connect to state management and DB.

## Brand Kit Placeholders
- **Upload Logo**: `src/features/brand/LogoUpload.tsx` -> Connect to Cloud Storage API.
- **Save Brand Profile**: `src/features/brand/SaveButton.tsx` -> Connect to DB.

## Template Engine
- **Load Templates**: `src/features/templates/TemplateList.tsx` -> Connect to API instead of `src/mock/templates.json`.
