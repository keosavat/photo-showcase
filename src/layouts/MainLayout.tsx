import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export const MainLayout: React.FC<{ 
  children: React.ReactNode, 
  activeId: string, 
  onNavigate: (id: string) => void 
}> = ({ children, activeId, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-background">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} activeId={activeId} onNavigate={onNavigate} />
        
        <main className="flex-1 relative overflow-auto bg-muted/20">
          {children}
        </main>
      </div>
    </div>
  );
};
