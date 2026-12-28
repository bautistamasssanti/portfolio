import { expect, test, type Page } from '@playwright/test';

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

for (const width of [320, 390, 768, 1440])
  for (const [path] of homes)
    test(`${path} no desborda a ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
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
