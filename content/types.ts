import type { Mode, Palette } from '@/lib/theme';

export type Locale = 'es' | 'en';
export const slugs = ['motorsport-stats', 'zelmichat', 'portfolio'] as const;
export type Slug = (typeof slugs)[number];
export type Link = { label: string; href: string };
export type Entry = { title: string; detail: string; date: string; href?: string };
export type Case = { title: string; summary: string; tags: string[]; link: Link };

export type Content = {
  meta: { title: string; description: string };
  nav: { skip: string; label: string; projects: string; experience: string; contact: string; otherLanguage: string };
  hero: { name: string; line: string; projects: string; cv: Link };
  projects: { title: string; readCase: string };
  cases: Record<Slug, Case>;
  more: { title: string; items: Entry[] };
  background: { title: string; items: Entry[] };
  stack: { title: string; items: string[] };
  contact: { title: string; line: string; email: Link; links: Link[]; footer: string };
  theme: { open: string; palette: string; mode: string; palettes: Record<Palette, string>; modes: Record<Mode, string> };
};
