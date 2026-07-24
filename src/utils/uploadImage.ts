/**
 * uploadImage.ts — upload an image file to ImgBB and return its public URL.
 * Google Sheets can't store binaries, so logos are hosted on ImgBB and only the
 * URL is saved back to the host DB (see HANDOFF.md §4).
 *
 * The API key is read from the `imgbbApiKey` argument or the `VITE_IMGBB_KEY`
 * environment variable. Never hardcode a key — configure it in `.env.local`.
 */

export function getImgbbKey(explicit?: string): string | undefined {
  return explicit || (import.meta.env.VITE_IMGBB_KEY as string | undefined);
}

/** Read a File as a base64 data URL (used as a local fallback when no ImgBB key). */
export function fileToDataUrl(file: File | Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export interface UploadResult {
  url: string;
  deleteUrl?: string;
  thumbUrl?: string;
}

/** Upload a File/Blob to ImgBB. Throws on missing key or failure. */
export async function uploadToImgBB(file: File | Blob, apiKey?: string): Promise<UploadResult> {
  const key = getImgbbKey(apiKey);
  if (!key) {
    throw new Error(
      'ImgBB API key missing. Set VITE_IMGBB_KEY in .env.local or pass imgbbApiKey to the module.',
    );
  }

  const form = new FormData();
  form.append('image', file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    body: form,
  });

  if (!res.ok) {
    throw new Error(`ImgBB upload failed (HTTP ${res.status})`);
  }

  const json: any = await res.json();
  const url: string | undefined = json?.data?.url ?? json?.data?.display_url;
  if (!url) {
    throw new Error('ImgBB response did not include an image URL');
  }

  return {
    url,
    deleteUrl: json?.data?.delete_url,
    thumbUrl: json?.data?.thumb?.url,
  };
}
