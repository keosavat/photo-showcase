import React from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Bell, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';

export interface HeaderProps {
  toggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="text-xl font-display font-bold bg-gradient-to-r from-primary-navy to-accent-royal bg-clip-text text-transparent dark:from-primary-champagne dark:to-accent-gold">
          Luxe Editor
        </div>
      </div>

      <div className="flex-1 max-w-md mx-8 hidden md:block relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          className="pl-9 bg-muted/50 border-none h-9 rounded-full focus-visible:ring-1" 
          placeholder="ຄົ້ນຫາແມ່ແບບ..." 
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Claude Hook: Notification Dropdown API */}
        <Button variant="ghost" size="icon" className="relative rounded-full">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent-emerald"></span>
        </Button>
        
        {/* Claude Hook: User Profile Auth API */}
        <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-transparent hover:ring-border transition-all">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
