import { getContent, slugs, type Locale } from '@/content';
import { other, routes } from '@/lib/routes';

export function Home({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  return (
    <>
      <header>
        <a href={routes[other(locale)].home}>{t.nav.otherLanguage}</a>
      </header>
      <main>
        <h1>{t.hero.name}</h1>
        <p>{t.hero.line}</p>
        <section id="projects">
          <h2>{t.projects.title}</h2>
          {slugs.map(s => <article key={s}><h3>{t.cases[s].title}</h3><p>{t.cases[s].summary}</p></article>)}
        </section>
        <section><h2>{t.more.title}</h2></section>
        <section id="experience"><h2>{t.background.title}</h2></section>
        <section><h2>{t.stack.title}</h2></section>
        <section id="contact"><h2>{t.contact.title}</h2></section>
      </main>
    </>
  );
}
