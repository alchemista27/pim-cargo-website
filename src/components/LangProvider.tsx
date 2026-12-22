'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type { Lang } from '@/data/site';

interface LangContextValue {
  lang: Lang;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
}

const LangContext = createContext<LangContextValue>({
  lang: 'id',
  menuOpen: false,
  setMenuOpen: () => {},
  toggleMenu: () => {},
  closeMenu: () => {},
});

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Keep body.open class synced for drawer styles
  useEffect(() => {
    document.body.classList.toggle('open', menuOpen);
  }, [menuOpen]);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <LangContext.Provider value={{ lang, menuOpen, setMenuOpen, toggleMenu, closeMenu }}>
      {children}
    </LangContext.Provider>
  );
}

export function useSiteUI() {
  return useContext(LangContext);
}
