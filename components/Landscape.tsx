import type { CSSProperties, ReactNode } from 'react';
import { layers } from '@/lib/landscape';
import { cookie } from '@/lib/shapes';
import css from './Landscape.module.css';

const lag = (value: number, style?: CSSProperties) => ({ '--lag': value, ...style }) as CSSProperties;

function Layer({ index }: { index: number }) {
  const { path, trees, lag: value } = layers[index];
  return (
    <svg
      className={css.layer}
      style={lag(value, { fill: `var(--color-hill-${index + 1})` })}
      viewBox="0 0 2400 800"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      data-layer={index}
    >
      <path d={path} />
      {trees.map(tree => <rect key={tree.x} {...tree} rx={tree.width / 2} />)}
    </svg>
  );
}

/** Portada: el texto va entre la segunda colina y la tercera. `compact` es la versión baja de las páginas internas. */
export function Landscape({ compact = false, children }: { compact?: boolean; children: ReactNode }) {
  return (
    <div className={`${css.scene} ${compact ? css.compact : ''}`}>
      <div className={css.far}>
        <div className={css.pinned}>
          <div className={css.sun} style={lag(0.9, { clipPath: cookie(3.5) })} />
          {!compact && <Layer index={0} />}
          {!compact && <Layer index={1} />}
        </div>
      </div>
      <div className={css.intro} style={lag(0.55)}>{children}</div>
      {!compact && <Layer index={2} />}
      <Layer index={3} />
      <Layer index={4} />
    </div>
  );
}
