import type { MetadataRoute } from 'next';
import { slugs } from '@/content';
import { casePaths, homePaths, site } from '@/lib/metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  return [homePaths, ...slugs.map(casePaths)].flatMap(paths => {
    const languages = { es: site + paths.es, en: site + paths.en };
    return [languages.es, languages.en].map(url => ({ url, alternates: { languages } }));
  });
}
