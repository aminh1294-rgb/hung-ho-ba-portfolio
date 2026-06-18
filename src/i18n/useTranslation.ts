import { useApp } from '../context/AppContext';
import vi from './locales/vi';
import en from './locales/en';
import type { Translations } from './types';

const locales: Record<'vi' | 'en', Translations> = { vi, en };

export function useTranslation() {
  const { locale } = useApp();
  const t = locales[locale];
  return { t, locale };
}
