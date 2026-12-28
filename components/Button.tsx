import type { ReactNode } from 'react';
import css from './Button.module.css';
import { Icon, type IconName } from './Icon';

type Props = { href: string; variant?: 'filled' | 'tonal'; icon?: IconName; label?: string; children: ReactNode };

export function Button({ href, variant = 'filled', icon, label, children }: Props) {
  return (
    <a href={href} className={`${css.button} ${css[variant]} ${(icon && css[icon]) ?? ''}`} aria-label={label}>
      {icon === 'back' && <Icon name="back" />}
      {children}
      {icon && icon !== 'back' && <Icon name={icon} />}
    </a>
  );
}
