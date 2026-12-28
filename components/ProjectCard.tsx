import type { Case } from '@/content';
import { Button } from './Button';
import { Chips } from './Chips';
import css from './ProjectCard.module.css';

export function ProjectCard({ project, href, readCase }: { project: Case; href: string; readCase: string }) {
  const { title, summary, tags, link } = project;
  return (
    <article className={css.card}>
      <div className={css.image} />
      <div className={css.body}>
        <h3>{title}</h3>
        <p>{summary}</p>
        <Chips items={tags} />
        <div className={css.actions}>
          <Button href={href} icon="arrow" label={`${readCase}: ${title}`}>{readCase}</Button>
          <Button href={link.href} variant="tonal" label={`${link.label}: ${title}`}>{link.label}</Button>
        </div>
      </div>
    </article>
  );
}
