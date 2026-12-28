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
