import React from 'react';
import { Bell, BookHeart, Compass, Home, MessageCircleHeart } from 'lucide-react';
import type { ActiveTab } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenQuotes: () => void;
  hasDailyReminder: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenQuotes,
  hasDailyReminder,
}) => {
  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'diario', label: 'Diario' },
    { id: 'chat', label: 'Chat' },
    { id: 'recursos', label: 'Recursos' },
  ];

  const mobileTabs: Array<{
    id: ActiveTab | 'frases';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'diario', label: 'Diario', icon: BookHeart },
    { id: 'chat', label: 'Chat', icon: MessageCircleHeart },
    { id: 'recursos', label: 'Recursos', icon: Compass },
    { id: 'frases', label: 'Frases', icon: Bell },
  ];

  return (
    <>
      {/* Desktop Fixed Top Navigation */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-40 border-b border-[#EAE6DC] bg-[#F8F6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <button
            type="button"
            onClick={() => onSelectTab('inicio')}
            className="font-serif text-xl font-semibold tracking-tight text-[#2C2B29] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#A68A38] transition-colors"
          >
            Strong for Life
          </button>

          <nav className="flex items-center gap-7" aria-label="Navegación principal">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#A68A38]'
                      : 'text-[#6E6B64] hover:text-[#2C2B29]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A68A38]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <PWAInstallButton variant="header" />
            <button
              type="button"
              onClick={onOpenQuotes}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE6DC] bg-white text-[#2C2B29] transition-colors hover:border-[#A68A38] hover:text-[#A68A38] cursor-pointer"
              aria-label="Abrir frases del día"
              title="Frases del día"
            >
              <Bell className="h-4.5 w-4.5" />
              {hasDailyReminder && (
                <span className="sr-only">Aviso diario activo</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation (5 tabs) */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#EAE6DC] bg-white/95 backdrop-blur-md pb-safe"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id !== 'frases' && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === 'frases') {
                    onOpenQuotes();
                  } else {
                    onSelectTab(tab.id);
                  }
                }}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#A68A38]' : 'text-[#6E6B64]'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[11px] font-medium leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
