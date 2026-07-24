import React from 'react';
import { cn } from '@/utils/cn';

export interface PropertyPanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  defaultExpanded?: boolean;
}

export const PropertyPanel: React.FC<PropertyPanelProps> = ({ 
  title, 
  children, 
  className,
  defaultExpanded = true 
}) => {
  // UI State only
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  return (
    <div className={cn("border-b border-border/50 py-4", className)}>
      <div 
        className="flex items-center justify-between cursor-pointer mb-2 px-4"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="text-muted-foreground text-xs">
          {isExpanded ? "▲" : "▼"}
        </span>
      </div>
      {isExpanded && (
        <div className="px-4 space-y-4">
          {children}
        </div>
      )}
    </div>
  );
};
