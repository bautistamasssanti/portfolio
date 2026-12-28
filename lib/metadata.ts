import type { Metadata } from 'next';
import { getContent, type Locale, type Slug } from '@/content';
import { routes } from './routes';

export const site = 'https://bautistamassanti.vercel.app';

const pageMetadata = (locale: Locale, title: string, description: string, paths: Record<Locale, string>): Metadata => ({
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: paths[locale], languages: paths },
  openGraph: {
    title,
    description,
    url: paths[locale],
    locale: locale === 'es' ? 'es_AR' : 'en_US',
    images: [{ url: `/og-${locale}.png`, width: 1200, height: 630 }],
  },
});

export const homePaths: Record<Locale, string> = { es: routes.es.home, en: routes.en.home };
export const casePaths = (slug: Slug): Record<Locale, string> => ({ es: routes.es.project(slug), en: routes.en.project(slug) });

export const homeMetadata = (locale: Locale) => {
  const { title, description } = getContent(locale).meta;
  return pageMetadata(locale, title, description, homePaths);
};

export const caseMetadata = (locale: Locale, slug: Slug) => {
  const { cases, hero } = getContent(locale);
  return pageMetadata(locale, `${cases[slug].title} · ${hero.name}`, cases[slug].summary, casePaths(slug));
};
