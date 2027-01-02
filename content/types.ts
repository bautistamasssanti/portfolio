import type { Mode, Palette } from '@/lib/theme';

export type Locale = 'es' | 'en';
export const slugs = ['motorsport-stats', 'zelmichat', 'calendar-widget', 'portfolio'] as const;
export type Slug = (typeof slugs)[number];
export type Link = { label: string; href: string };
/** `href` linkea el título; `link` agrega un link con texto propio debajo del detalle. */
export type Entry = { title: string; detail: string; date: string; href?: string; link?: Link };
export type Case = {
  title: string;
  summary: string;
  tags: string[];
  /** El primero también va en la tarjeta del inicio. */
  links: Link[];
  facts: { label: string; value: string }[];
  sections: { title: string; body: string[] }[];
  image?: { src: string; alt: string; width: number; height: number };
};

export type Content = {
  meta: { title: string; description: string };
  nav: { skip: string; label: string; projects: string; experience: string; contact: string; otherLanguage: string };
  hero: { name: string; line: string; projects: string; cv: Link };
  projects: { title: string; readCase: string; back: string; others: string; previous: string; next: string };
  cases: Record<Slug, Case>;
  more: { title: string; items: Entry[] };
  data: { title: string; items: Entry[] };
  background: { title: string; items: Entry[] };
  certifications: { title: string; items: Entry[] };
  stack: { title: string; items: string[] };
  contact: { title: string; line: string; email: Link; links: Link[]; footer: string; storybook: Link };
  notFound: { line: string; home: string };
  theme: { open: string; palette: string; mode: string; palettes: Record<Palette, string>; modes: Record<Mode, string> };
};
