import { expect, test, type Page } from '@playwright/test';
import { slugs } from '../content/types';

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

for (const path of ['/', '/en', ...slugs.map(slug => `/proyectos/${slug}`)])
  test(`${path} no desborda entre 320 y 1440 px`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `a ${width} px`).toBe(0);
    }
  });

test('el botón de idioma lleva a la misma página en el otro idioma', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en');
  await page.getByRole('link', { name: 'Español' }).click();
  await expect(page).toHaveURL('/');
});

/** Posición de la colina del fondo respecto del documento: solo cambia si el paisaje se anima. */
const hillTop = (page: Page) => page.locator('[data-layer="0"]').evaluate(e => e.getBoundingClientRect().top + scrollY);
const scrollDown = (page: Page) => page.evaluate(() => scrollTo({ top: 400, behavior: 'instant' }));

test('el paisaje se mueve al hacer scroll', async ({ page }) => {
  await page.goto('/');
  const before = await hillTop(page);
  await scrollDown(page);
  await expect.poll(() => hillTop(page)).toBeGreaterThan(before + 100);
});

test('con movimiento reducido el paisaje queda quieto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const before = await hillTop(page);
  await scrollDown(page);
  await page.waitForTimeout(100);
  expect(await hillTop(page)).toBeCloseTo(before, 0);
});

for (const slug of slugs)
  test(`caso ${slug}: se abre desde el inicio y cambia de idioma`, async ({ page }) => {
    await page.goto('/');
    await page.locator(`a[href="/proyectos/${slug}"]`).click();
    await expect(page).toHaveURL(`/proyectos/${slug}`);
    await expect(page.locator('h1')).toBeVisible();
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(`/en/projects/${slug}`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

test('un caso permite volver a proyectos y pasar al anterior y al siguiente', async ({ page }) => {
  await page.goto('/proyectos/zelmichat');
  await page.getByRole('link', { name: 'Caso anterior: Motorsport Stats' }).click();
  await expect(page).toHaveURL('/proyectos/motorsport-stats');
  await page.getByRole('link', { name: 'Siguiente caso: ZelmiChat' }).click();
  await expect(page).toHaveURL('/proyectos/zelmichat');
  await page.getByRole('link', { name: 'Volver a proyectos' }).click();
  await expect(page).toHaveURL('/#projects');
  await expect(page.locator('#projects')).toBeInViewport();
});

test('los botones con ícono tienen el mismo aire a los dos lados', async ({ page }) => {
  for (const path of ['/', '/proyectos/zelmichat']) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const gaps = await page.locator('main a:has(> svg)').evaluateAll(links => links.map(a => {
      const text = document.createRange();
      text.selectNodeContents([...a.childNodes].find(n => n.nodeType === Node.TEXT_NODE)!);
      const box = a.getBoundingClientRect(), parts = [text.getBoundingClientRect(), a.querySelector('path')!.getBoundingClientRect()];
      return Math.min(...parts.map(r => r.left)) - box.left - (box.right - Math.max(...parts.map(r => r.right)));
    }));
    expect(gaps.length).toBeGreaterThan(2);
    for (const gap of gaps) expect(Math.abs(gap)).toBeLessThan(1);
  }
});

test('las secciones quedan centradas en la barra', async ({ page }) => {
  await page.goto('/');
  for (const width of [768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const [bar, nav, name] = await Promise.all(['header', 'header nav', 'header > a'].map(async s => (await page.locator(s).first().boundingBox())!));
    expect(Math.abs(nav.x + nav.width / 2 - (bar.x + bar.width / 2)), `a ${width} px`).toBeLessThan(1);
    expect(nav.x, `a ${width} px`).toBeGreaterThan(name.x + name.width);
  }
});

test('las imágenes cargan', async ({ page }) => {
  for (const slug of ['motorsport-stats', 'calendar-widget']) {
    await page.goto(`/proyectos/${slug}`);
    const image = page.locator('main img');
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
  }
});

const all = ['/', '/en', ...slugs.flatMap(slug => [`/proyectos/${slug}`, `/en/projects/${slug}`])];
for (const path of all)
  test(`${path}: metadatos, links internos y sin teléfonos`, async ({ page, request }) => {
    await page.goto(path);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(2);
    expect(await page.content()).not.toMatch(/\+?54[\s)]*9?[\s-]*11[\s-]*\d{4}/);
    const hrefs = await page.locator('a[href^="/"], meta[property="og:image"]').evaluateAll(nodes =>
      nodes.map(n => new URL(n.getAttribute('href') ?? n.getAttribute('content')!, location.href).pathname),
    );
    for (const href of new Set(hrefs)) expect((await request.get(href)).status(), href).toBe(200);
  });

for (const [path, name] of [['/', 'Ver presentación (PDF)'], ['/en', 'View slides (PDF, in Spanish)']] as const)
  test(`${path}: las presentaciones son PDF`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page.getByRole('link', { name }).evaluateAll(links => links.map(a => a.getAttribute('href')!));
    expect(hrefs).toHaveLength(2);
    for (const href of hrefs) expect((await request.get(href)).headers()['content-type']).toBe('application/pdf');
  });

for (const path of ['/nada', '/proyectos/nada', '/en/projects/nothing'])
  test(`${path} da 404 en los dos idiomas`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole('link', { name: 'Ir al inicio' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Go to home' })).toBeVisible();
  });

test('el sitemap lista todas las páginas', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml.match(/<loc>/g)).toHaveLength(all.length);
});
