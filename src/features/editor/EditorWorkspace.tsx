import React from 'react';
import { PropertyPanel } from '@/components/shared/PropertyPanel';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { PreviewEngine, type PreviewFormat } from '@/preview/PreviewEngine';
import { useEditorStore } from '@/store/useEditorStore';
import { useExport } from '@/hooks/useExport';
import { useModule } from '@/store/moduleContext';

const FORMATS: { label: string, value: PreviewFormat }[] = [
  { label: 'Square (1:1)', value: 'square' },
  { label: 'Portrait (4:5)', value: 'portrait' },
  { label: 'Story (9:16)', value: 'story' },
  { label: 'Landscape (16:9)', value: 'landscape' },
];

export const EditorWorkspace: React.FC = () => {
  const { format, bgColor, brightness, contrast, setFormat, setBgColor, setBrightness, setContrast } = useEditorStore();
  const { exportImage } = useExport();
  const { onExportImage } = useModule();

  const handleExport = async () => {
    const dataUrl = await exportImage('preview-container', `export-${format}-${Date.now()}`, 'png');
    if (dataUrl && onExportImage) onExportImage(dataUrl);
  };

  return (
    <div className="flex h-full w-full animate-in fade-in">
      {/* Canvas Area */}
      <div className="flex-1 flex flex-col p-8 bg-muted/30">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border/50">
          <span className="text-sm font-medium mr-4">Preview Size:</span>
          {FORMATS.map(f => (
            <Button 
              key={f.value}
              variant={format === f.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFormat(f.value)}
            >
              {f.label}
            </Button>
          ))}
        </div>
        
        <div className="flex-1 flex items-center justify-center relative overflow-hidden">
          <div id="preview-container" className="p-4 rounded-xl flex items-center justify-center">
             <PreviewEngine 
               format={format} 
               config={{ backgroundColor: bgColor, brightness, contrast }} 
             />
          </div>
        </div>
      </div>

      {/* Properties Panel */}
      <div className="w-80 bg-surface border-l border-border h-full overflow-y-auto pb-20 shrink-0">
        <div className="p-4 border-b border-border flex justify-between items-center">
          <h2 className="font-semibold">ການຕັ້ງຄ່າ (Properties)</h2>
          <Button size="sm" onClick={handleExport} className="bg-accent-emerald hover:bg-accent-emerald/90 text-white shadow-sm">
            ສົ່ງອອກ
          </Button>
        </div>
        
        <PropertyPanel title="ສີ ແລະ ພື້ນຫຼັງ (Colors)">
          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <Label className="text-sm text-foreground/80">ພື້ນຫຼັງ (Background)</Label>
                <div className="flex gap-2">
                   {['#FFFFFF', '#1C1C1E', '#F7E7CE', '#000080'].map(c => (
                     <div
                       key={c}
                       className="w-6 h-6 rounded-full border border-border cursor-pointer transition-transform hover:scale-110"
                       style={{ backgroundColor: c }}
                       onClick={() => setBgColor(c)}
                     />
                   ))}
                </div>
             </div>
             {/* Full color picker — any color, not just presets */}
             <div className="flex items-center gap-2">
               <input
                 type="color"
                 value={bgColor}
                 onChange={(e) => setBgColor(e.target.value)}
                 className="h-9 w-12 rounded border border-border bg-transparent cursor-pointer p-0"
                 title="ເລືອກສີເອງ / Pick any color"
               />
               <input
                 value={bgColor}
                 onChange={(e) => setBgColor(e.target.value)}
                 className="flex-1 rounded-md border border-border bg-transparent px-2 py-1.5 text-sm uppercase"
                 placeholder="#RRGGBB"
               />
             </div>
          </div>
        </PropertyPanel>

        <PropertyPanel title="ຮູບພາບ (Image Settings)">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <Label>ຄວາມສະຫວ່າງ (Brightness)</Label>
                <span>{brightness}%</span>
              </div>
              <Slider 
                value={[brightness]} 
                max={200} 
                min={0}
                step={1} 
                onValueChange={(v) => setBrightness(v[0])}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <Label>ຄວາມຄົມຊັດ (Contrast)</Label>
                <span>{contrast}%</span>
              </div>
              <Slider 
                value={[contrast]} 
                max={200} 
                min={0}
                step={1} 
                onValueChange={(v) => setContrast(v[0])}
              />
            </div>
          </div>
        </PropertyPanel>
      </div>
    </div>
  );
};
