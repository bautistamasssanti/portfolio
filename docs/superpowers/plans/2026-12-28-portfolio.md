# Portfolio: plan de implementación

> **Para quien lo ejecute:** SUB-SKILL REQUERIDA: superpowers:executing-plans o superpowers:subagent-driven-development, tarea por tarea. Los pasos usan casillas (`- [ ]`).

**Objetivo:** publicar un portfolio bilingüe y estático, con tres paletas, claro y oscuro, y un paisaje que reacciona al scroll.

**Arquitectura:** Next.js con App Router y dos layouts raíz, uno por idioma. Las rutas son archivos mínimos que llaman a vistas compartidas (`views/`), que reciben el idioma y leen los textos de `content/`. Todo color, espacio y resorte vive en `styles/tokens.css`. El único componente de cliente es el selector de paleta.

**Tecnologías:** Next.js 16.5, React 19, TypeScript 5, CSS Modules, Storybook 10, Playwright y axe.

**Spec:** `docs/superpowers/specs/2026-12-28-portfolio-design.md`

## Restricciones globales

- Dependencias de ejecución: solo `next`, `react` y `react-dom`.
- El repo es público: ni teléfono, ni datos de otras personas, ni proyectos no públicos en código, textos, documentos o commits.
- Todo dato sobre Bautista sale de su perfil. No se inventan métricas ni logros.
- Colores solo mediante variables de `styles/tokens.css`. Textos visibles solo desde `content/`.
- Áreas táctiles de 48 px como mínimo. Anillo de foco de 3 px.
- Sin desborde horizontal desde 320 px. Con movimiento reducido, nada se anima.
- Paletas: `petroleo` (por defecto), `papaya`, `bosque`. Modos: `system` (por defecto), `light`, `dark`.
- Ningún push, repo remoto ni publicación sin el OK de Bautista.

## Archivos

```
app/(es)/layout.tsx, page.tsx, proyectos/[slug]/page.tsx
app/(en)/en/layout.tsx, page.tsx, projects/[slug]/page.tsx
app/global-not-found.tsx, sitemap.ts, icon.svg
views/Home.tsx, Case.tsx                    páginas completas, sin textos propios
components/Shell.tsx                        <html>, fuente, script de tema
components/TopBar, ThemePicker, Button, Chip, ProjectCard, ListItem, Landscape  (.tsx + .module.css + .stories.tsx)
.storybook/main.ts, preview.tsx             catálogo
components/Foundations.stories.tsx          color, tipografía, espacio y movimiento
content/types.ts, es.ts, en.ts, index.ts    textos y datos
lib/theme.ts, routes.ts, landscape.ts, metadata.ts
styles/tokens.css, global.css
tests/site.spec.ts, theme.spec.ts, a11y.spec.ts, storybook.spec.ts
```

## Cambios al ejecutar (tareas 1 a 7)

- `next.config.ts` se crea en la tarea 7, junto con la página 404 que lo necesita.
- `Case` suma `facts`, `sections` y `shots` en la tarea 5, cuando existen las páginas que los usan. `link` es obligatorio.
- `Chip` pasó a ser `Chips` (la lista completa) y los íconos viven en `Icon`.
- La galleta del sol y la del selector salen de `lib/shapes.ts`.
- En tablet (desde 700 px) la primera tarjeta ocupa todo el ancho y la barra muestra las secciones, como en el Figma. Las tres columnas empiezan en 1100 px.
- **Storybook 10.6 y no 11:** la 11 pide Node 22.12 y el proyecto se desarrolla con Node 20.
- Los casos usan una sola captura (resultados de la carrera). ZelmiChat y este portfolio llevan portadas dibujadas en `Cover`.
- `links` del caso es una lista: el primero también va en la tarjeta. El pie vive en `Footer`.
- La portada de las páginas internas es `Landscape` con `compact`. El fundido entre páginas usa `@view-transition`, sin JavaScript.
- La prueba de desborde mide los cuatro anchos en una sola carga por página.
- El inicio suma las secciones de análisis de datos y certificaciones, y dos proyectos más (Rust y Bid4Wheels).
- El código vigente es el del repo: los bloques de abajo son el punto de partida.

---

### Tarea 1: sitio navegable en dos idiomas

**Archivos:** crear `package.json`, `next.config.ts`, `tsconfig.json`, `.gitignore`, `playwright.config.ts`, `content/*`, `lib/routes.ts`, `components/Shell.tsx`, `views/Home.tsx`, layouts y páginas de inicio, `tests/site.spec.ts`.

**Produce:** `Locale`, `Slug`, `Content`, `getContent(locale): Content`, `routes[locale].home | .project(slug)`, `<Shell locale>`.

- [x] **Paso 1: proyecto base**

```bash
npm init -y
npm i next@16.5.3 react@19 react-dom@19
npm i -D typescript@5 @types/node@20 @types/react@19 @types/react-dom@19 @playwright/test @axe-core/playwright
npx playwright install chromium
npm pkg set private=true type=module scripts.dev="next dev" scripts.build="next build" scripts.start="next start" scripts.typecheck="tsc --noEmit" scripts.test="playwright test"
```

```ts
// next.config.ts
import type { NextConfig } from 'next';
export default { experimental: { globalNotFound: true } } satisfies NextConfig;
```

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:3100' },
  webServer: { command: 'npm run build && npm run start -- -p 3100', url: 'http://localhost:3100', timeout: 120_000, reuseExistingServer: false },
});
```

- [x] **Paso 2: prueba que falla**

```ts
// tests/site.spec.ts
import { expect, test } from '@playwright/test';
const homes = [['/', 'es'], ['/en', 'en']] as const;
for (const [path, lang] of homes) {
  test(`${path} responde en ${lang} y sin errores`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', e => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveText('Bautista Massanti');
    expect(errors).toEqual([]);
  });
}
```

Correr `npm test`. Se espera que falle: no hay páginas.

- [x] **Paso 3: contenido y rutas**

```ts
// content/types.ts
export type Locale = 'es' | 'en';
export const slugs = ['motorsport-stats', 'zelmichat', 'portfolio'] as const;
export type Slug = (typeof slugs)[number];
export type Link = { label: string; href: string };
export type Entry = { title: string; detail: string; date: string; href?: string };
export type Case = {
  title: string; summary: string; tags: string[]; link?: Link;
  facts: { label: string; value: string }[];
  sections: { title: string; body: string[] }[];
  shots: { src: string; alt: string }[];
};
export type Content = {
  meta: { title: string; description: string };
  nav: { skip: string; projects: string; experience: string; contact: string; otherLanguage: string };
  hero: { name: string; line: string; projects: string; cv: Link };
  projects: { title: string; readCase: string; nextCase: string; back: string };
  cases: Record<Slug, Case>;
  more: { title: string; items: Entry[] };
  background: { title: string; items: Entry[] };
  stack: { title: string; items: string[] };
  contact: { title: string; line: string; links: Link[]; footer: string; storybook: string };
  theme: { open: string; palette: string; mode: string; palettes: Record<'petroleo' | 'papaya' | 'bosque', string>; modes: Record<'system' | 'light' | 'dark', string> };
};
```

```ts
// content/index.ts
import type { Content, Locale } from './types';
import { en } from './en';
import { es } from './es';
export const getContent = (locale: Locale): Content => (locale === 'es' ? es : en);
export * from './types';
```

```ts
// lib/routes.ts
import type { Locale, Slug } from '@/content';
export const routes = {
  es: { home: '/', project: (s: Slug) => `/proyectos/${s}` },
  en: { home: '/en', project: (s: Slug) => `/en/projects/${s}` },
} satisfies Record<Locale, { home: string; project: (s: Slug) => string }>;
export const other = (l: Locale): Locale => (l === 'es' ? 'en' : 'es');
```

`es.ts` toma los textos del Figma (nodo `19:140`) y los casos de la tarea 5. `en.ts` dice lo mismo en inglés natural. Tipos obligatorios: si falta un texto, `npm run typecheck` falla.

- [x] **Paso 4: layouts y páginas**

```tsx
// components/Shell.tsx
import { Roboto_Flex } from 'next/font/google';
import type { ReactNode } from 'react';
import type { Locale } from '@/content';
import { themeScript } from '@/lib/theme';
import '@/styles/tokens.css';
import '@/styles/global.css';
const font = Roboto_Flex({ subsets: ['latin'], axes: ['opsz'], variable: '--font' });
export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-palette="petroleo" className={font.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
```

```tsx
// app/(es)/layout.tsx  (la versión en inglés usa locale="en")
import type { ReactNode } from 'react';
import { Shell } from '@/components/Shell';
export default function Layout({ children }: { children: ReactNode }) { return <Shell locale="es">{children}</Shell>; }

// app/(es)/page.tsx
import { Home } from '@/views/Home';
export default function Page() { return <Home locale="es" />; }
```

En esta tarea `Home` muestra las secciones de la spec con HTML semántico (`header`, `main`, `section`, `h1`, `h2`) y sin estilos. `lib/theme.ts` arranca con `export const themeScript = ''` y se completa en la tarea 2.

- [x] **Paso 5:** `npm run typecheck && npm test`. Se espera que pase.
- [x] **Paso 6:** commit `feat: bilingual site skeleton`.

---

### Tarea 2: tokens, paletas y modo

**Archivos:** crear `styles/tokens.css`, `styles/global.css`, `components/ThemePicker.tsx` y su CSS, `tests/theme.spec.ts`. Modificar `lib/theme.ts`.

**Produce:** `palettes`, `modes`, `themeScript`, `<ThemePicker t={Content['theme']}>`, variables `--color-*`, `--sky-1..2`, `--hill-1..5`, `--space-*`, `--radius-*`, `--ease-fast`, `--ease-spatial`, `--ease-effects` y sus `--dur-*`.

- [x] **Paso 1: pruebas que fallan**

```ts
// tests/theme.spec.ts
import { expect, test } from '@playwright/test';
const bg = (p: import('@playwright/test').Page) => p.evaluate(() => getComputedStyle(document.querySelector('main')!).backgroundColor);

test('la elección sobrevive a la recarga y se aplica antes de hidratar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Cambiar colores' }).click();
  await page.getByRole('radio', { name: 'Bosque' }).check();
  await page.getByRole('radio', { name: 'Oscuro' }).check();
  await page.route('**/_next/static/**/*.js', r => r.abort());
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'bosque');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('el modo sistema sigue al dispositivo', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const light = await bg(page);
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await bg(page)).not.toBe(light);
});

test('un valor guardado inválido deja los valores por defecto', async ({ page }) => {
  await page.addInitScript(() => { localStorage.palette = 'x'; localStorage.mode = 'y'; });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'petroleo');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});

test('el selector se maneja con teclado y se cierra con Escape', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Cambiar colores' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('radio', { name: 'Papaya' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('radio', { name: 'Papaya' })).toBeHidden();
});
```

- [x] **Paso 2: tema**

```ts
// lib/theme.ts
export const palettes = ['petroleo', 'papaya', 'bosque'] as const;
export const modes = ['system', 'light', 'dark'] as const;
export type Palette = (typeof palettes)[number];
export type Mode = (typeof modes)[number];
export const themeScript = `(()=>{const d=document.documentElement;d.dataset.js='';try{const p=localStorage.palette,m=localStorage.mode;if(${JSON.stringify(palettes)}.includes(p))d.dataset.palette=p;if(m==='light'||m==='dark')d.dataset.theme=m}catch{}})()`;
const save = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* bloqueado: vale para esta visita */ } };
export function setPalette(p: Palette) { document.documentElement.dataset.palette = p; save('palette', p); }
export function setMode(m: Mode) {
  const d = document.documentElement.dataset;
  if (m === 'system') delete d.theme; else d.theme = m;
  save('mode', m);
}
```

- [x] **Paso 3: `styles/tokens.css`**

Los valores salen de las variables del Figma (colecciones `Paleta`, `Espacio` y `Radio`), que se generaron con el algoritmo de Material (TonalSpot, spec 2025). Estructura, con todos los roles de `Paleta` en cada paleta:

```css
:root { color-scheme: light dark;
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-6:24px; --space-8:32px; --space-12:48px; --space-16:64px; --space-24:96px;
  --radius-sm:8px; --radius-md:12px; --radius-lg:16px; --radius-xl:28px; --radius-2xl:48px; --radius-full:999px; }
[data-theme=light] { color-scheme: light }
[data-theme=dark] { color-scheme: dark }
[data-palette=petroleo] { --color-primary: light-dark(#1B696F, …); --color-on-primary: light-dark(#E8FDFF, …); … }
```

Los resortes son `linear()` de 25 puntos calculados con amortiguación y rigidez de la spec: 0,6/800, 0,8/380 y 1,0/1600.

- [x] **Paso 4: selector**

```tsx
// components/ThemePicker.tsx
'use client';
import { useEffect, useState } from 'react';
import type { Content } from '@/content';
import { modes, palettes, setMode, setPalette, type Mode, type Palette } from '@/lib/theme';
import css from './ThemePicker.module.css';
export function ThemePicker({ t }: { t: Content['theme'] }) {
  const [palette, choosePalette] = useState<Palette>('petroleo');
  const [mode, chooseMode] = useState<Mode>('system');
  useEffect(() => {
    const d = document.documentElement.dataset;
    choosePalette((d.palette as Palette) ?? 'petroleo');
    chooseMode((d.theme as Mode) ?? 'system');
  }, []);
  return (
    <div className={css.root}>
      <button type="button" className={css.button} popoverTarget="theme" aria-label={t.open}>{/* ícono palette del Figma */}</button>
      <div id="theme" popover="auto" className={css.panel}>
        <fieldset><legend>{t.palette}</legend>
          {palettes.map(p => <label key={p} data-palette={p}><input type="radio" name="palette" checked={palette === p} onChange={() => { choosePalette(p); setPalette(p); }} /><i aria-hidden="true" />{t.palettes[p]}</label>)}
        </fieldset>
        <fieldset><legend>{t.mode}</legend>
          {modes.map(m => <label key={m}><input type="radio" name="mode" checked={mode === m} onChange={() => { chooseMode(m); setMode(m); }} />{t.modes[m]}</label>)}
        </fieldset>
      </div>
    </div>
  );
}
```

`.root` está oculto salvo con `:global([data-js])`, porque sin JavaScript no sirve.

- [x] **Paso 5:** `npm run typecheck && npm test`. Se espera que pase.
- [x] **Paso 6:** commit `feat: palettes and color modes`.

---

### Tarea 3: componentes e inicio responsive

**Archivos:** crear `components/{TopBar,Button,Chip,ProjectCard,ListItem}.tsx` con su CSS, `tests/a11y.spec.ts`. Modificar `views/Home.tsx`, `tests/site.spec.ts`.

**Consume:** tokens y contenido. **Produce:** `<TopBar locale alternate>`, `<Button href variant="filled"|"tonal" icon?>`, `<Chip>`, `<ProjectCard locale slug>`, `<ListItem entry>`.

- [x] **Paso 1: pruebas que fallan**

```ts
// tests/a11y.spec.ts
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
const pages = ['/'];
for (const path of pages) for (const palette of ['petroleo', 'papaya', 'bosque']) for (const mode of ['light', 'dark'])
  test(`axe ${path} ${palette} ${mode}`, async ({ page }) => {
    await page.addInitScript(([p, m]) => { localStorage.palette = p; localStorage.mode = m; }, [palette, mode]);
    await page.goto(path);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
```

```ts
// tests/site.spec.ts, se agrega
for (const width of [320, 390, 768, 1440]) for (const path of ['/', '/en'])
  test(`${path} no desborda a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });
```

- [x] **Paso 2:** implementar los componentes con las medidas del tablero Componentes (`7:2`). Reglas que no se ven en el Figma:

```css
/* Button.module.css */
.button { min-height: 48px; border-radius: 24px; transition: border-radius var(--dur-fast) var(--ease-fast), background var(--dur-effects) var(--ease-effects); }
.button:active { border-radius: var(--radius-md); }
/* global.css */
:focus-visible { outline: 3px solid var(--color-primary); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }
```

Radio de 24 px y no 999: así la transición a 12 px se ve completa. La grilla de tarjetas usa `repeat(auto-fit, minmax(min(100%, 340px), 1fr))`. Los links de sección de la barra se ocultan debajo de 900 px. El primer elemento enfocable es "Saltar al contenido".

- [x] **Paso 3:** comparar capturas a 390, 768 y 1440 px con los nodos `19:596`, `19:372` y `19:140`, y corregir diferencias.
- [x] **Paso 4:** `npm run typecheck && npm test`. Se espera que pase.
- [x] **Paso 5:** commit `feat: home page`.

---

### Tarea 4: paisaje

**Archivos:** crear `lib/landscape.ts`, `components/Landscape.tsx` y su CSS. Modificar `views/Home.tsx`, `tests/site.spec.ts`.

**Produce:** `layers: { path: string; trees: Tree[]; lag: number }[]`, `sun: string`, `<Landscape>{texto}</Landscape>`.

- [x] **Paso 1: pruebas que fallan**

```ts
// tests/site.spec.ts, se agrega
const top = (p: import('@playwright/test').Page) => p.locator('[data-layer="0"]').evaluate(e => e.getBoundingClientRect().top + scrollY);
test('el paisaje se mueve al hacer scroll', async ({ page }) => {
  await page.goto('/');
  const before = await top(page);
  await page.evaluate(() => scrollTo({ top: 400, behavior: 'instant' }));
  await expect.poll(() => top(page)).toBeGreaterThan(before + 100);
});
test('con movimiento reducido queda quieto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const before = await top(page);
  await page.evaluate(() => scrollTo({ top: 400, behavior: 'instant' }));
  await page.waitForTimeout(100);
  expect(await top(page)).toBeCloseTo(before, 0);
});
```

- [x] **Paso 2: formas, calculadas al compilar**

```ts
// lib/landscape.ts
type Hill = [base: number, amp: number, freq: number, phase: number];
export type Tree = { x: number; y: number; w: number; h: number };
const y = (x: number, [base, amp, f, ph]: Hill) =>
  base - amp * (Math.sin((x / 2400) * Math.PI * 2 * f + ph) * 0.62 + Math.sin((x / 2400) * Math.PI * 2 * f * 2.1 + ph * 1.7) * 0.38);
const path = (h: Hill) => `M${Array.from({ length: 121 }, (_, i) => `${i * 20} ${y(i * 20, h).toFixed(1)}`).join('L')}L2400 800L0 800Z`;
const hills: Hill[] = [[250, 95, 1.3, 0.4], [340, 85, 1.7, 2.1], [430, 70, 1.5, 4], [530, 60, 2.1, 1.2], [650, 45, 1.6, 3.2]];
const trees: [number, number][][] = [[], [],
  [[900, 70], [930, 92], [962, 64], [1480, 84], [1512, 60]],
  [[640, 130], [690, 170], [738, 120], [1300, 110], [1345, 150], [1710, 160], [1760, 120]],
  [[420, 190], [490, 240], [1590, 230], [1665, 180], [2000, 210]]];
const lag = [0.82, 0.66, 0.48, 0.28, 0];
export const layers = hills.map((h, i) => ({
  path: path(h), lag: lag[i],
  trees: trees[i].map(([x, height]): Tree => ({ x: Math.round(x - height * 0.15), y: Math.round(y(x, h) + 14 - height), w: Math.round(height * 0.3), h: height })),
}));
export const sun = `M${Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * Math.PI * 2, r = 92 + 7 * Math.cos(12 * a); return `${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`;
```

- [x] **Paso 3: movimiento**

```css
/* Landscape.module.css */
.hero { position: relative; height: 100svh; min-height: 620px; overflow: clip; background: linear-gradient(var(--sky-1), var(--sky-2) 70%); }
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: scroll()) {
  .move { animation: drift linear both; animation-timeline: scroll(root); animation-range: 0 100svh; }
} }
@keyframes drift { to { transform: translateY(calc(var(--lag) * 100svh)); } }
```

Orden de atrás hacia adelante: sol (0,90), colinas 1 y 2, texto (0,55), colinas 3 a 5. Todos los SVG llevan `aria-hidden="true"`. `main` tiene esquinas superiores de 48 px y margen superior de -48 px.

- [x] **Paso 4:** mirar el sol y el texto a 320, 390, 768 y 1440 px, y también apaisado (844 × 390). El sol no debe tapar el texto.
- [x] **Paso 5:** `npm run typecheck && npm test`. Commit `feat: scroll landscape`.

---

### Tarea 5: casos

**Archivos:** crear `views/Case.tsx` y su CSS, las dos rutas `[slug]`, `public/shots/*.webp`. Modificar `content/es.ts`, `content/en.ts`, pruebas.

**Consume:** `slugs`, `Case`, `routes`. **Produce:** seis páginas estáticas.

- [x] **Paso 1: pruebas que fallan.** En `a11y.spec.ts`, `pages` pasa a `['/', '/proyectos/motorsport-stats']`. En `site.spec.ts`:

```ts
import { slugs } from '../content/types';
for (const slug of slugs) test(`caso ${slug}: existe y cambia de idioma`, async ({ page }) => {
  expect((await page.goto(`/proyectos/${slug}`))?.status()).toBe(200);
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(`/en/projects/${slug}`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
test('un caso inexistente da 404', async ({ page }) => {
  expect((await page.goto('/proyectos/nada'))?.status()).toBe(404);
});
```

- [x] **Paso 2: rutas**

```tsx
// app/(es)/proyectos/[slug]/page.tsx  (en inglés: app/(en)/en/projects/[slug]/page.tsx con locale="en")
import { slugs, type Slug } from '@/content';
import { Case } from '@/views/Case';
export const dynamicParams = false;
export const generateStaticParams = () => slugs.map(slug => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <Case locale="es" slug={(await params).slug as Slug} />;
}
```

- [x] **Paso 3: contenido.** Cuatro secciones por caso, de uno o dos párrafos cortos. Hechos permitidos:

| Caso | Hechos |
|---|---|
| Motorsport Stats | Único autor, mar - jul 2025, materia de mobile. Kotlin, Compose, Material 3, MVVM, Hilt, Room, Firebase Auth, notificaciones programadas, biometría. El bug: Wikipedia empezó a rechazar clientes sin identificar entre agosto y septiembre de 2025; la pantalla esperaba la foto sin límite; cada pedido de datos eran tres por redirecciones y la API permite 4 por segundo. Diagnóstico con Claude Code. Pendiente dicho con franqueza: caché y tests |
| ZelmiChat | Feb - nov 2024, 2 frontend y 4 backend, materia Laboratorio III con una empresa real. Chat principal, cambio de conversación, back-office, arquitectura inicial, Compound Components, Context y Hooks, Sass adaptable, API REST, componentes en Figma, Scrum y demos al cliente |
| Este portfolio | Dic 2026. Design system en Figma, tres paletas por dos modos, paisaje sin JavaScript, axe en las seis combinaciones. Decisiones y diseño de Bautista; construcción con Claude Code |

- [x] **Paso 4: capturas.** Resultados de la carrera y temporada 2025, sin fotos ni mapas de terceros. Se recortan los 128 px de la barra de estado y se guardan a 720 px de ancho en WebP con `sharp`, que ya viene con Next.
- [x] **Paso 5:** `npm run typecheck && npm test`. Commit `feat: case studies`.

---

### Tarea 6: Storybook

**Archivos:** crear `.storybook/main.ts`, `.storybook/preview.tsx`, `components/*.stories.tsx`, `components/Foundations.stories.tsx`, `tests/storybook.spec.ts`. Modificar `package.json`, `.gitignore`, `next.config.ts` y el pie del inicio.

**Consume:** componentes, `styles/tokens.css`, `palettes`. **Produce:** catálogo estático en `public/storybook`, servido en `/storybook`.

- [x] **Paso 1: instalar y configurar**

```bash
npm i -D storybook@10.6.11 @storybook/nextjs-vite@10.6.11 @storybook/addon-a11y@10.6.11 vite@8
npm pkg set scripts.storybook="storybook dev -p 6006" scripts.build="storybook build --quiet -o public/storybook && next build"
echo "public/storybook/" >> .gitignore
```

```ts
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/nextjs-vite';
export default {
  stories: ['../components/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y'],
  framework: '@storybook/nextjs-vite',
} satisfies StorybookConfig;
```

```tsx
// .storybook/preview.tsx
import type { Preview } from '@storybook/nextjs-vite';
import { Roboto_Flex } from 'next/font/google';
import { palettes } from '../lib/theme';
import '../styles/tokens.css';
import '../styles/global.css';
const font = Roboto_Flex({ subsets: ['latin'], axes: ['opsz'], variable: '--font' });
export default {
  globalTypes: {
    palette: { description: 'Paleta', toolbar: { icon: 'paintbrush', items: [...palettes], dynamicTitle: true } },
    mode: { description: 'Modo', toolbar: { icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { palette: 'petroleo', mode: 'light' },
  decorators: [(Story, { globals }) => {
    const d = document.documentElement;
    d.dataset.js = ''; d.dataset.palette = globals.palette; d.dataset.theme = globals.mode; d.classList.add(font.variable);
    return <Story />;
  }],
} satisfies Preview;
```

```ts
// next.config.ts, se agrega
redirects: async () => [{ source: '/storybook', destination: '/storybook/index.html', permanent: false }],
```

- [x] **Paso 2: prueba que recorre todas las historias**

```ts
// tests/storybook.spec.ts
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
for (const mode of ['light', 'dark']) test(`todas las historias cargan y pasan axe en ${mode}`, async ({ page, request }) => {
  test.setTimeout(90_000);
  const { entries } = await (await request.get('/storybook/index.json')).json();
  const ids = Object.values(entries as Record<string, { id: string; type: string }>).filter(e => e.type === 'story').map(e => e.id);
  expect(ids.length).toBeGreaterThanOrEqual(12);
  for (const id of ids) await test.step(id, async () => {
    await page.goto(`/storybook/iframe.html?id=${id}&viewMode=story&globals=mode:${mode}`);
    await expect(page.locator('#storybook-root > *').first()).toBeVisible();
    await expect(page.locator('body')).not.toHaveClass(/sb-show-errordisplay/);
    expect.soft((await new AxeBuilder({ page }).include('#storybook-root').analyze()).violations, id).toEqual([]);
  });
});
```

Correr y ver que falla: todavía no hay historias.

- [x] **Paso 3: historias.** Una por componente, con los textos de `content/es.ts`. Modelo:

```tsx
// components/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './Button';
const meta = { title: 'Componentes/Botón', component: Button, args: { href: '#', children: 'Ver proyectos', variant: 'filled' } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Relleno: Story = {};
export const Tonal: Story = { args: { variant: 'tonal' } };
```

| Archivo | Historias |
|---|---|
| Button | Relleno, Tonal, con ícono |
| Chip | Chip |
| ProjectCard | Motorsport Stats, ZelmiChat |
| ListItem | Con link, Sin link |
| ThemePicker | Cerrado, Abierto |
| TopBar | Barra superior, a ancho de celular y de escritorio |
| Landscape | Paisaje |
| Foundations | Color (muestra, variable y par de texto), Tipografía, Espacio y forma, Movimiento |

El botón de ícono se muestra dentro de `TopBar` y `ThemePicker`, que son los únicos que lo usan.

- [x] **Paso 4:** agregar en el pie el link a `/storybook/index.html`, que entra en la prueba de links internos.
- [x] **Paso 5:** `npm run typecheck && npm test`. Commit `feat: storybook`.

---

### Tarea 7: metadatos, 404, CV e integración continua

**Archivos:** crear `lib/metadata.ts`, `app/sitemap.ts`, `app/icon.svg`, `app/global-not-found.tsx`, `public/og-es.png`, `public/og-en.png`, `public/cv/Bautista_Massanti_CV_{ES,EN}.pdf`, `.github/workflows/ci.yml`, `README.md`. Modificar páginas y pruebas.

- [x] **Paso 1: pruebas que fallan**

```ts
// tests/site.spec.ts, se agrega
const all = [['/', '/en'], ...slugs.map(s => [`/proyectos/${s}`, `/en/projects/${s}`])].flat();
for (const path of all) test(`${path}: metadatos, links internos y sin teléfonos`, async ({ page, request }) => {
  await page.goto(path);
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{40,}/);
  await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(2);
  expect(await page.content()).not.toMatch(/\+?54[\s)]*9?[\s-]*11[\s-]*\d{4}/);
  const hrefs = await page.locator('a[href^="/"]').evaluateAll(as => as.map(a => (a as HTMLAnchorElement).pathname)) // incluye /storybook/index.html;
  for (const h of new Set(hrefs)) expect((await request.get(h)).status(), h).toBe(200);
});
test('404 en los dos idiomas', async ({ page }) => {
  expect((await page.goto('/nada'))?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Ir al inicio' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go to home' })).toBeVisible();
});
```

- [x] **Paso 2: metadatos**

```ts
// lib/metadata.ts
import type { Metadata } from 'next';
import type { Locale } from '@/content';
export const site = 'https://bautistamassanti.vercel.app';
export const pageMetadata = (locale: Locale, title: string, description: string, paths: Record<Locale, string>): Metadata => ({
  metadataBase: new URL(site), title, description,
  alternates: { canonical: paths[locale], languages: { es: paths.es, en: paths.en } },
  openGraph: { title, description, url: paths[locale], locale: locale === 'es' ? 'es_AR' : 'en_US', images: [`/og-${locale}.png`] },
});
```

Las imágenes para compartir son capturas de 1200 × 630 de la portada de cada idioma.

- [x] **Paso 3: CV.** Se generan los dos PDF con la plantilla actual, sin teléfono ni referencias. Se extrae el texto de cada PDF para comprobarlo y se miran las páginas.
- [x] **Paso 4: integración continua**

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run typecheck
      - run: npm test
```

- [x] **Paso 5:** `npm run typecheck && npm test`. Commit `feat: metadata, CV and CI`.

---

### Tarea 8: revisión final y publicación

- [x] **Paso 1:** Lighthouse en celular sobre la versión de producción, inicio y un caso: rendimiento de 95 o más, accesibilidad 100, CLS menor a 0,1.
- [x] **Paso 2:** controlar cada dato contra el perfil y la lista privada de nombres, incluido el historial de git. Abrir cada link externo.
- [ ] **Paso 3:** Bautista revisa el sitio local y los textos, en particular "qué aprendí" de cada caso.
- [ ] **Paso 4, con su OK:** crear el repo público, subir `main`, conectar Vercel y confirmar la URL. Si cambia, se corrige `site` en `lib/metadata.ts`.
- [ ] **Paso 5:** repetir la revisión en la URL pública, incluido Safari en iPhone.
