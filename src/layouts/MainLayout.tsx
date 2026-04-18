
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { CommandPalette } from '@/components/common/CommandPalette';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function MainLayout() {
  const { i18n } = useTranslation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const isRTL = i18n.language === 'ar';

  // Keyboard shortcut for command palette
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      setCommandPaletteOpen(true);
    }
  };

  return (
    <div 
      className={cn(
        "h-screen w-full overflow-hidden bg-background flex flex-row"
      )}
      onKeyDown={handleKeyDown}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header 
          onCommandPaletteOpen={() => setCommandPaletteOpen(true)}
        />
        
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-muted/30">
          <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      <CommandPalette 
        open={commandPaletteOpen} 
        onOpenChange={setCommandPaletteOpen} 
      />
    </div>
  );
}
