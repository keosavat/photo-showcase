import React from 'react';
import { cn } from '@/utils/cn';
import { Label } from '@/components/ui/label';

export interface ColorPickerProps {
  label: string;
  value: string;
  onChange?: (color: string) => void;
  className?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ label, value, onChange, className }) => {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <Label className="text-sm text-foreground/80">{label}</Label>
      <div className="flex items-center space-x-2">
        <label
          className="w-8 h-8 rounded-md border border-border shadow-sm cursor-pointer block"
          style={{ backgroundColor: value }}
          title={value}
        >
          <input
            type="color"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className="opacity-0 w-0 h-0 absolute"
            aria-label={label}
          />
        </label>
        <span className="text-xs text-muted-foreground uppercase">{value}</span>
      </div>
    </div>
  );
};
