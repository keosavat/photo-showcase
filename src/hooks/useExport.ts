import { useCallback } from 'react';
import { toPng, toJpeg, toBlob } from 'html-to-image';
import download from 'downloadjs';

export const useExport = () => {
  /**
   * Render an element to an image, trigger a local download, and return the
   * data URL (so the host can also persist it via onExportImage). Returns null
   * on failure.
   */
  const exportImage = useCallback(
    async (
      elementId: string,
      filename: string,
      format: 'png' | 'jpeg' = 'png',
    ): Promise<string | null> => {
      try {
        const node = document.getElementById(elementId);
        if (!node) {
          console.error(`Element with id ${elementId} not found`);
          return null;
        }
        const opts = { quality: 1, pixelRatio: 2 } as const;
        const dataUrl = format === 'png' ? await toPng(node, opts) : await toJpeg(node, opts);
        download(dataUrl, `${filename}.${format}`);
        return dataUrl;
      } catch (error) {
        console.error('Export failed:', error);
        return null;
      }
    },
    [],
  );

  /** Render an element to a PNG Blob (for the Web Share API / uploads). */
  const exportBlob = useCallback(async (elementId: string): Promise<Blob | null> => {
    try {
      const node = document.getElementById(elementId);
      if (!node) return null;
      return await toBlob(node, { quality: 1, pixelRatio: 2 });
    } catch (error) {
      console.error('Export (blob) failed:', error);
      return null;
    }
  }, []);

  return { exportImage, exportBlob };
};
