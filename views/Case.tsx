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
  const at = (step: number) => slugs[(slugs.indexOf(slug) + step + slugs.length) % slugs.length];
  const siblings = [
    { label: projects.previous, slug: at(-1), icon: 'back' },
    { label: projects.next, slug: at(1), icon: 'arrow' },
  ] as const;
  return (
    <>
      <TopBar locale={locale} alternate={routes[other(locale)].project(slug)} />
      <main id="content" tabIndex={-1}>
        <Landscape compact>
          <div className={css.back}><Button href={`${routes[locale].home}#projects`} variant="tonal" icon="back">{projects.back}</Button></div>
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
              <nav className={css.siblings} aria-label={projects.others}>
                {siblings.map(({ label, slug, icon }) => (
                  <div key={label}>
                    <p>{label}</p>
                    <Button href={routes[locale].project(slug)} variant="tonal" icon={icon} label={`${label}: ${cases[slug].title}`}>{cases[slug].title}</Button>
                  </div>
                ))}
              </nav>
            </article>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
