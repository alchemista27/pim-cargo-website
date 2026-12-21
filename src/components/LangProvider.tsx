'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { LANG_DICT } from '@/data/lang-dict';

type Lang = 'en' | 'id';

interface LangContextValue {
  lang: Lang;
  toggleLang: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
}

const STORAGE_KEY = 'pim-lang';
const ATTRS = ['alt', 'placeholder', 'aria-label', 'title'] as const;
const originalTextStore = new WeakMap<Text, string>();

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  toggleLang: () => {},
  menuOpen: false,
  setMenuOpen: () => {},
  toggleMenu: () => {},
  closeMenu: () => {},
});

function norm(s: string) {
  return s.replace(/\s+/g, ' ').trim();
}

function getTextNodes(root: Node): Text[] {
  const out: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.nodeName)) return NodeFilter.FILTER_REJECT;
      if (parent.closest('.lang')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  let current: Node | null;
  while ((current = walker.nextNode())) {
    out.push(current as Text);
  }
  return out;
}

function applyLanguage(lang: Lang) {
  document.documentElement.lang = lang === 'id' ? 'id' : 'en';

  getTextNodes(document.body).forEach((node) => {
    const val = node.nodeValue || '';
    const key = norm(val);
    if (!key) return;
    if (lang === 'id') {
      const translated = LANG_DICT[key];
      if (translated !== undefined) {
        if (!originalTextStore.has(node)) originalTextStore.set(node, val);
        const lead = val.match(/^\s*/)?.[0] ?? '';
        const trail = val.match(/\s*$/)?.[0] ?? '';
        node.nodeValue = `${lead}${translated}${trail}`;
      }
    } else if (originalTextStore.has(node)) {
      node.nodeValue = originalTextStore.get(node)!;
      originalTextStore.delete(node);
    }
  });

  ATTRS.forEach((attr) => {
    document.querySelectorAll(`[${attr}]`).forEach((el) => {
      if (el.closest('.lang')) return;
      const dataKey = `data-en-${attr}`;
      const val = el.getAttribute(attr) || '';
      if (lang === 'id') {
        const key = norm(val);
        const translated = LANG_DICT[key];
        if (translated !== undefined) {
          if (!el.hasAttribute(dataKey)) el.setAttribute(dataKey, val);
          el.setAttribute(attr, translated);
        }
      } else if (el.hasAttribute(dataKey)) {
        el.setAttribute(attr, el.getAttribute(dataKey)!);
        el.removeAttribute(dataKey);
      }
    });
  });
}

export function LangProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lang, setLang] = useState<Lang>('en');
  const [hydrated, setHydrated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hydrate saved language from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id') setLang('id');
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Apply language on change or client-side route navigation
  useEffect(() => {
    if (!hydrated) return;
    const raf = window.requestAnimationFrame(() => applyLanguage(lang));
    const timer = window.setTimeout(() => applyLanguage(lang), 60);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [lang, pathname, hydrated]);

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

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'id' ? 'en' : 'id';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <LangContext.Provider
      value={{ lang, toggleLang, menuOpen, setMenuOpen, toggleMenu, closeMenu }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useSiteUI() {
  return useContext(LangContext);
}
