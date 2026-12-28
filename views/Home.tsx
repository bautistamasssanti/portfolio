import { Button } from '@/components/Button';
import { Chips } from '@/components/Chips';
import { Footer } from '@/components/Footer';
import { Landscape } from '@/components/Landscape';
import { ListItem } from '@/components/ListItem';
import { ProjectCard } from '@/components/ProjectCard';
import { TopBar } from '@/components/TopBar';
import { getContent, slugs, type Locale } from '@/content';
import { other, routes } from '@/lib/routes';
import css from './Page.module.css';

export function Home({ locale }: { locale: Locale }) {
  const { hero, projects, cases, more, data, background, certifications, stack, contact } = getContent(locale);
  return (
    <>
      <TopBar locale={locale} alternate={routes[other(locale)].home} />
      <main id="content" tabIndex={-1}>
        <Landscape>
          <h1 className={css.name}>{hero.name}</h1>
          <p className={css.line}>{hero.line}</p>
          <div className={css.actions}>
            <Button href="#projects">{hero.projects}</Button>
            <Button href={hero.cv.href} variant="tonal">{hero.cv.label}</Button>
          </div>
        </Landscape>
        <div className={css.sheet}>
          <section id="projects">
            <h2>{projects.title}</h2>
            <div className={css.cards}>
              {slugs.map(slug => (
                <ProjectCard key={slug} slug={slug} project={cases[slug]} href={routes[locale].project(slug)} readCase={projects.readCase} />
              ))}
            </div>
          </section>
          <section>
            <h2>{more.title}</h2>
            <ul className={css.list}>{more.items.map(entry => <ListItem key={entry.title} entry={entry} />)}</ul>
          </section>
          <section>
            <h2>{data.title}</h2>
            <ul className={css.list}>{data.items.map(entry => <ListItem key={entry.title} entry={entry} />)}</ul>
          </section>
          <section id="experience">
            <h2>{background.title}</h2>
            <ul className={css.list}>{background.items.map(entry => <ListItem key={entry.title} entry={entry} />)}</ul>
          </section>
          <section>
            <h2>{certifications.title}</h2>
            <ul className={css.list}>{certifications.items.map(entry => <ListItem key={entry.title} entry={entry} />)}</ul>
          </section>
          <section>
            <h2>{stack.title}</h2>
            <Chips items={stack.items} />
          </section>
          <section id="contact" className={css.contact}>
            <h2>{contact.title}</h2>
            <p>{contact.line}</p>
            <div className={css.actions}>
              <Button href={contact.email.href} icon="mail">{contact.email.label}</Button>
              {contact.links.map(link => <Button key={link.href} href={link.href} variant="tonal">{link.label}</Button>)}
            </div>
          </section>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
