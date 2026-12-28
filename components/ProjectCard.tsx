import type { Case, Slug } from '@/content';
import { Button } from './Button';
import { Chips } from './Chips';
import { Cover } from './Cover';
import css from './ProjectCard.module.css';

export function ProjectCard({ slug, project, href, readCase }: { slug: Slug; project: Case; href: string; readCase: string }) {
  const { title, summary, tags, links: [link] } = project;
  return (
    <article className={css.card}>
      <Cover slug={slug} />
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
