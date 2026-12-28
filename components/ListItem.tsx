import type { Entry } from '@/content';
import { Icon } from './Icon';
import css from './ListItem.module.css';

export function ListItem({ entry }: { entry: Entry }) {
  const { detail, date, href } = entry;
  const title = entry.title.replace(' ·', '\u00a0·'); // que ningún renglón empiece con el punto
  return (
    <li className={css.item}>
      <h3>{href ? <a href={href}>{title}</a> : title}</h3>
      <p>{detail}</p>
      <span className={css.date}>{date}</span>
      {href && <Icon name="external" />}
    </li>
  );
}
