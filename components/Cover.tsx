import type { Slug } from '@/content';
import { layers } from '@/lib/landscape';
import { cookie } from '@/lib/shapes';
import css from './Cover.module.css';

const shape = cookie(3.5);
const shots: Partial<Record<Slug, number>> = { 'motorsport-stats': 742, 'calendar-widget': 905 };

/** Imagen decorativa de la tarjeta: el texto de al lado ya dice lo importante. */
export function Cover({ slug }: { slug: Slug }) {
  if (shots[slug])
    return (
      <div className={css.cover}>
        <img className={css.phone} src={`/shots/${slug}.webp`} alt="" width={720} height={shots[slug]} loading="lazy" />
      </div>
    );
  if (slug === 'zelmichat')
    return (
      <div className={`${css.cover} ${css.chat}`} aria-hidden="true">
        <span className={css.question}><i /></span>
        <span className={css.avatar} style={{ clipPath: shape }} />
        <span className={css.answer}><i /><i /><i /></span>
      </div>
    );
  return (
    <div className={`${css.cover} ${css.sky}`} aria-hidden="true">
      <span className={css.sun} style={{ clipPath: shape }} />
      <svg viewBox="0 0 2400 800" preserveAspectRatio="xMidYMax slice">
        {layers.map(({ path, trees }, i) => (
          <g key={i} fill={`var(--color-hill-${i + 1})`}>
            <path d={path} />
            {trees.map(tree => <rect key={tree.x} {...tree} rx={tree.width / 2} />)}
          </g>
        ))}
      </svg>
    </div>
  );
}
