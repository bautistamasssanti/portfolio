import { useId } from 'react';
import type { Entry } from '@/content';
import { Icon } from './Icon';
import css from './ListItem.module.css';

export function ListItem({ entry }: { entry: Entry }) {
  const { detail, date, href, link } = entry;
  const id = useId();
  const title = entry.title.replace(' ·', '\u00a0·'); // que ningún renglón empiece con el punto
  return (
    <li className={css.item}>
      <h3 id={id}>{href ? <a href={href}>{title}</a> : title}</h3>
      <p>
        {detail}
        {link && <a href={link.href} aria-describedby={id} className={css.link}>{link.label}</a>}
      </p>
      <span className={css.date}>{date}</span>
      {(href ?? link) && <Icon name="external" />}
    </li>
  );
}
