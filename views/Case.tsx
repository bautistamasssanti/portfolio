import { Button } from '@/components/Button';
import { Chips } from '@/components/Chips';
import { Footer } from '@/components/Footer';
import { Landscape } from '@/components/Landscape';
import { TopBar } from '@/components/TopBar';
import { getContent, slugs, type Locale, type Slug } from '@/content';
import { other, routes } from '@/lib/routes';
import css from './Case.module.css';
import page from './Page.module.css';

export function Case({ locale, slug }: { locale: Locale; slug: Slug }) {
  const { cases, projects } = getContent(locale);
  const { title, summary, tags, links, facts, sections, image } = cases[slug];
  const next = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  return (
    <>
      <TopBar locale={locale} alternate={routes[other(locale)].project(slug)} />
      <main id="content" tabIndex={-1}>
        <Landscape compact>
          <h1 className={css.title}>{title}</h1>
          <p className={page.line}>{summary}</p>
          <div className={css.tags}><Chips items={tags} /></div>
        </Landscape>
        <div className={page.sheet}>
          <div className={css.layout}>
            <aside className={css.aside}>
              <dl className={css.facts}>
                {facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <div className={page.actions}>
                {links.map((link, i) => <Button key={link.href} href={link.href} variant={i ? 'tonal' : 'filled'}>{link.label}</Button>)}
              </div>
            </aside>
            <article className={css.article}>
              {image && <img className={css.image} {...image} />}
              {sections.map(section => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </section>
              ))}
              <nav className={css.next} aria-label={projects.next}>
                <p>{projects.next}</p>
                <Button href={routes[locale].project(next)} variant="tonal" icon="arrow">{cases[next].title}</Button>
              </nav>
            </article>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
