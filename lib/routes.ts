import type { Locale, Slug } from '@/content';

export const routes = {
  es: { home: '/', project: (s: Slug) => `/proyectos/${s}` },
  en: { home: '/en', project: (s: Slug) => `/en/projects/${s}` },
} satisfies Record<Locale, { home: string; project: (s: Slug) => string }>;

export const other = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es');
