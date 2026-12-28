import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Landscape } from '@/components/Landscape';
import { Shell } from '@/components/Shell';
import { getContent, type Locale } from '@/content';
import { routes } from '@/lib/routes';
import page from '@/views/Page.module.css';

export const metadata: Metadata = { title: '404 · Bautista Massanti' };

const locales: Locale[] = ['es', 'en'];

export default function NotFound() {
  return (
    <Shell locale="es">
      <main>
        <Landscape>
          <h1 className={page.name}>404</h1>
          {locales.map(locale => <p key={locale} lang={locale} className={page.line}>{getContent(locale).notFound.line}</p>)}
          <div className={page.actions}>
            {locales.map((locale, i) => (
              <Button key={locale} href={routes[locale].home} variant={i ? 'tonal' : 'filled'}>{getContent(locale).notFound.home}</Button>
            ))}
          </div>
        </Landscape>
      </main>
    </Shell>
  );
}
