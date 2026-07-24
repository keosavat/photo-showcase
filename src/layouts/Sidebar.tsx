import React from 'react';
import { cn } from '@/utils/cn';
import { LayoutDashboard, Image as ImageIcon, Briefcase, Type, Square, Settings, Palette } from 'lucide-react';

export interface SidebarProps {
  isOpen: boolean;
  activeId: string;
  onNavigate: (id: string) => void;
}

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'ໜ້າຫຼັກ', id: 'dashboard' },
  { icon: ImageIcon, label: 'ແມ່ແບບ', id: 'templates' },
  { icon: Briefcase, label: 'ແບຣນຄິດ', id: 'brand' },
  { icon: Type, label: 'ຂໍ້ຄວາມ', id: 'text' },
  { icon: Square, label: 'ກອບຮູບ', id: 'frames' },
  { icon: Palette, label: 'ພື້ນຫຼັງ', id: 'background' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeId, onNavigate }) => {
  return (
    <aside 
      className={cn(
        "bg-surface border-r border-border transition-all duration-300 flex flex-col",
        isOpen ? "w-64" : "w-[72px]"
      )}
    >
      <div className="flex-1 py-6 flex flex-col gap-2 px-3">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "flex items-center gap-4 px-3 py-3 rounded-lg transition-all text-sm font-medium",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-soft" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {isOpen && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </div>
      
      <div className="p-3 mt-auto">
        <button className="w-full flex items-center gap-4 px-3 py-3 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all text-sm font-medium">
          <Settings className="h-5 w-5 shrink-0" />
          {isOpen && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
};
