import { getContent, type Locale } from '@/content';
import { other, routes } from '@/lib/routes';
import { Icon } from './Icon';
import { ThemePicker } from './ThemePicker';
import css from './TopBar.module.css';

/** `alternate` es la misma página en el otro idioma. */
export function TopBar({ locale, alternate }: { locale: Locale; alternate: string }) {
  const { hero, nav, theme } = getContent(locale);
  const { home } = routes[locale];
  return (
    <>
      <a href="#content" className={css.skip}>{nav.skip}</a>
      <header className={css.bar}>
        <a href={home} className={css.name}>{hero.name}</a>
        <nav className={css.nav} aria-label={nav.label}>
          <a href={`${home}#projects`}>{nav.projects}</a>
          <a href={`${home}#experience`}>{nav.experience}</a>
          <a href={`${home}#contact`}>{nav.contact}</a>
        </nav>
        <a href={alternate} hrefLang={other(locale)} lang={other(locale)} className={css.language} aria-label={nav.otherLanguage}>
          <Icon name="translate" />
        </a>
        <ThemePicker t={theme} />
      </header>
    </>
  );
}
