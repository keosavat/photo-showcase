import { useCallback } from 'react';
import { toPng, toJpeg } from 'html-to-image';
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

        const dataUrl =
          format === 'png'
            ? await toPng(node, { quality: 1, pixelRatio: 2 })
            : await toJpeg(node, { quality: 1, pixelRatio: 2 });

        download(dataUrl, `${filename}.${format}`);
        return dataUrl;
      } catch (error) {
        console.error('Export failed:', error);
        return null;
      }
    },
    [],
  );

  return { exportImage };
};
