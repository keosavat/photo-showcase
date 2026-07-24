# Phase 2 — Integration (Done by Claude)

The module is now a **reusable, plug-and-play component** driven by props/callbacks
from the host app (the DAMS Google-Sheets application). No backend lives inside this
module — the host feeds data in and listens for changes.

## Usage

```tsx
import { PhotoShowcaseModule } from './photo-showcase/src'; // or your package path
import type { BrandData, Template } from './photo-showcase/src';

function HostPage() {
  const brand: BrandData = /* fetched from Google Sheets */;
  const templates: Template[] = /* fetched from Google Sheets */;

  return (
    <PhotoShowcaseModule
      initialBrandData={brand}
      templates={templates}
      onSaveBrand={(next) => saveBrandToSheets(next)}      // persist to Sheets
      onExportImage={(dataUrl) => uploadExportedImage(dataUrl)} // optional
      imgbbApiKey={import.meta.env.VITE_IMGBB_KEY}         // optional (else uses env)
      initialPage="dashboard"
    />
  );
}
```

## Props (inputs)

| Prop | Type | Purpose |
|---|---|---|
| `initialBrandData` | `BrandData` | Store profile + settings from the host DB |
| `templates` | `Template[]` | Templates from the host DB |
| `categories` | `string[]?` | Optional; derived from templates when omitted |
| `imgbbApiKey` | `string?` | Overrides `VITE_IMGBB_KEY` for logo uploads |
| `initialPage` | `string?` | `'dashboard' | 'brand' | 'editor'` … |

## Callbacks (outputs)

| Callback | Fires when | Host should |
|---|---|---|
| `onSaveBrand(brand)` | User clicks Save in Brand Kit | Write `brand` back to Google Sheets |
| `onExportImage(dataUrl)` | User exports in the Editor | (optional) upload/store the image |

## Logo upload (ImgBB)

Google Sheets can't store binaries, so uploaded logos go to **ImgBB** and only the
returned URL is passed into `onSaveBrand`.

1. Get a free key at https://api.imgbb.com/
2. Copy `.env.example` → `.env.local` and set `VITE_IMGBB_KEY=...` (or pass `imgbbApiKey`).
3. `src/utils/uploadImage.ts` → `uploadToImgBB(file, key)` returns the public URL.

> The key is read from env/prop only — never hardcoded.

## What changed vs Phase 1

- **New:** `src/PhotoShowcaseModule.tsx` (entry), `src/index.ts` (barrel), `src/types.ts`
  (public types), `src/store/moduleContext.tsx` (injects props/callbacks),
  `src/utils/uploadImage.ts` (ImgBB).
- **Wired:** `BrandKit` (controlled form + logo upload + Save→`onSaveBrand`),
  `TemplateList` (uses `templates` prop), `EditorWorkspace` (export → `onExportImage`),
  `ColorPicker` (real native color input).
- **Removed:** `src/mock/*.json`, `src/config/supabaseClient.ts`, and the
  `@supabase/supabase-js` dependency. `.env.example` now documents `VITE_IMGBB_KEY`.
- **App.tsx** is now only a standalone demo harness (feeds sample data via props).

## Verify

```bash
npm run build   # tsc type-check passes; vite bundles on your OS
npm run dev     # standalone demo with sample data
```
