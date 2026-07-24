# 🚀 Handoff Document for Claude (Phase 2 Integration)

## 📌 Context for Claude
Hello Claude! You are receiving the **PhotoShop Enterprise DAMS v2** project. 
Initially, we planned to build a standalone app, but the architecture has been updated: **This project is a SUB-MODULE designed to be plugged into the user's EXISTING Application.**
The user's main application already handles authentication and uses **Google Sheets** (via Google Drive/Apps Script) as its database. 

Your job in Phase 2 is **NOT** to build a backend from scratch, but rather to **wire this module up so it can communicate with the user's existing Google Sheets-backed application.**

---

## 🛠️ What has been completed (Phase 1 & 1.5)
Antigravity has built the UI and core internal logic:
1. **Premium UI/UX:** Built with Tailwind CSS, `shadcn/ui`, and Framer Motion. Uses `Noto Sans Lao` for localization.
2. **Global State (`useEditorStore.ts`):** We implemented `zustand` to manage the Editor's canvas state (Format, Background Color, Brightness, Contrast). It works perfectly without prop-drilling.
3. **Export Engine (`useExport.ts`):** We implemented `html-to-image` and `downloadjs`. The "Export" button in the Editor currently generates a high-quality PNG of the preview container.
4. **Mock Data:** Currently, components are importing mock JSON data from `src/mock/`.

---

## 🎯 Your Tasks for Phase 2 (Integration)

To make this a seamless plug-and-play module for the user's main app, please execute the following:

### 1. Refactor into a Reusable Component
Currently, this project runs as a standalone `App.tsx`. 
- **Action:** Refactor the entry point into an exportable component (e.g., `<PhotoShowcaseModule />`) so the user can easily `import` and render it inside their main React application.

### 2. Define Data Inputs (Props)
The module needs to receive data from the main app's Google Sheets database.
- **Action:** Update the module to accept props (or use Context) for:
  - `initialBrandData`: The store's name, logo URL, and colors fetched from Google Sheets.
  - `templates`: An array of template objects fetched from Google Sheets.

### 3. Define Data Outputs (Callbacks)
When the user interacts with the module, it needs to send data back to the main app so the main app can update Google Sheets.
- **Action:** Add callback props such as:
  - `onSaveBrand(newBrandData)`: Fired when the user clicks "Save" in the Brand Kit.
  - `onExportImage(imageDataUrl)`: (Optional) If the main app needs to save the exported image instead of just downloading it locally.

### 4. Image Upload Handling (ImgBB)
Since Google Sheets cannot store image files, the user's main app needs a way to store uploaded logos.
- **Action:** When the user uploads a new logo in the Brand Kit, implement an API call to upload that file to **ImgBB** (or another image host the user prefers), retrieve the public URL, and pass that URL into the `onSaveBrand` callback to be saved in Google Sheets.

### 5. Remove Mock Data & Unused Supabase Code
- **Action:** Delete `src/mock/brand.json` and `templates.json`.
- **Action:** You can safely remove `@supabase/supabase-js` and `src/config/supabaseClient.ts` as we are relying on the main app's Google Sheets connection instead.

---
**Summary for Claude:** Focus on creating clean interfaces (Props/Callbacks) so the user's main app can easily feed Google Sheets data into this UI, and listen for updates to save back to the Sheets. Good luck! 🚀
