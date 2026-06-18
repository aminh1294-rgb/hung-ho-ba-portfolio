import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '../i18n/types';

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  navbarLight: boolean;
  setNavbarLight: (light: boolean) => void;
  scrollTo: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem('locale');
    return saved === 'en' || saved === 'vi' ? saved : 'vi';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navbarLight, setNavbarLight] = useState(false);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem('locale', l);
    document.documentElement.lang = l;
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      mobileMenuOpen,
      setMobileMenuOpen,
      navbarLight,
      setNavbarLight,
      scrollTo,
    }),
    [locale, setLocale, mobileMenuOpen, navbarLight, scrollTo],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
