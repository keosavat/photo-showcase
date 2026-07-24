import React, { useRef } from 'react';
import { PropertyPanel } from '@/components/shared/PropertyPanel';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Upload } from 'lucide-react';
import { IdSheet } from './IdSheet';
import { useEditorStore, type SheetLayout } from '@/store/useEditorStore';
import { useExport } from '@/hooks/useExport';
import { useModule } from '@/store/moduleContext';
import { fileToDataUrl } from '@/utils/uploadImage';

const LAYOUTS: { label: string; value: SheetLayout }[] = [
  { label: 'ໃຫຍ່ + 6 ຮູບ', value: 'sheet' },
  { label: '6 ຮູບ', value: 'grid6' },
  { label: '8 ຮູບ', value: 'grid8' },
  { label: 'ຮູບດຽວ', value: 'single' },
];

const BG_PRESETS = [
  '#FFFFFF', '#F2F2F2', '#E8EDF2', '#DDEBF7', '#B9D4F1', '#8AB4E8',
  '#5A8FD6', '#2E6FC7', '#173A7A', '#0F766E', '#15803D', '#B91C1C',
  '#7C3AED', '#F7E7CE', '#1C1C1E',
];

export const EditorWorkspace: React.FC = () => {
  const { photoUrl, layout, bgColor, brightness, contrast, setPhotoUrl, setLayout, setBgColor, setBrightness, setContrast } =
    useEditorStore();
  const { exportImage } = useExport();
  const { onExportImage } = useModule();
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    setPhotoUrl(dataUrl);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleExport = async () => {
    const dataUrl = await exportImage('id-sheet', `id-sheet-${layout}-${Date.now()}`, 'png');
    if (dataUrl && onExportImage) onExportImage(dataUrl);
  };

  return (
    <div className="flex h-full w-full animate-in fade-in">
      {/* Canvas */}
      <div className="flex-1 flex flex-col p-8 bg-muted/30 overflow-auto">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border/50 flex-wrap">
          <span className="text-sm font-medium mr-2">ຮູບແບບແຜ່ນ / Layout:</span>
          {LAYOUTS.map((l) => (
            <Button
              key={l.value}
              variant={layout === l.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLayout(l.value)}
            >
              {l.label}
            </Button>
          ))}
        </div>
        <div className="flex-1 flex items-start justify-center">
          <IdSheet />
        </div>
      </div>

      {/* Properties */}
      <div className="w-80 bg-surface border-l border-border h-full overflow-y-auto pb-20 shrink-0">
        <div className="p-4 border-b border-border flex justify-between items-center">
          <h2 className="font-semibold">ຕັ້ງຄ່າ (Properties)</h2>
          <Button
            size="sm"
            onClick={handleExport}
            disabled={!photoUrl}
            className="bg-accent-emerald hover:bg-accent-emerald/90 text-white shadow-sm"
          >
            ສົ່ງອອກ / Export
          </Button>
        </div>

        <PropertyPanel title="ຮູບ (Photo)">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          <Button variant="outline" className="w-full gap-2" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" />
            {photoUrl ? 'ປ່ຽນຮູບ / Change photo' : 'ອັບໂຫຼດຮູບ / Upload photo'}
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            ແນະນຳ: ອັບຮູບພື້ນຂາວ/ຕັດພື້ນແລ້ວ ເພື່ອຜົນທີ່ດີ.
          </p>
        </PropertyPanel>

        <PropertyPanel title="ພື້ນຫຼັງ (Background)">
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {BG_PRESETS.map((c) => (
              <div
                key={c}
                className="w-6 h-6 rounded-full border border-border cursor-pointer transition-transform hover:scale-110"
                style={{ backgroundColor: c }}
                onClick={() => setBgColor(c)}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-9 w-12 rounded border border-border bg-transparent cursor-pointer p-0"
              title="ເລືອກສີເອງ"
            />
            <input
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="flex-1 rounded-md border border-border bg-transparent px-2 py-1.5 text-sm uppercase"
              placeholder="#RRGGBB"
            />
          </div>
        </PropertyPanel>

        <PropertyPanel title="ປັບຮູບ (Image Settings)">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <Label>ຄວາມສະຫວ່າງ (Brightness)</Label>
                <span>{brightness}%</span>
              </div>
              <Slider value={[brightness]} max={200} min={0} step={1} onValueChange={(v) => setBrightness(v[0])} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <Label>ຄວາມຄົມຊັດ (Contrast)</Label>
                <span>{contrast}%</span>
              </div>
              <Slider value={[contrast]} max={200} min={0} step={1} onValueChange={(v) => setContrast(v[0])} />
            </div>
          </div>
        </PropertyPanel>
      </div>
    </div>
  );
};
