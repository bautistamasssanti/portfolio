import { expect, test, type Page } from '@playwright/test';

const background = (page: Page) => page.evaluate(() => getComputedStyle(document.querySelector('main')!).backgroundColor);

test('la elección sobrevive a la recarga y se aplica sin esperar a React', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Cambiar colores' }).click();
  await page.getByRole('radio', { name: 'Bosque' }).check();
  await page.getByRole('radio', { name: 'Oscuro' }).check();
  const chosen = await background(page);

  await page.route('**/_next/static/**/*.js', route => route.abort());
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'bosque');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await background(page)).toBe(chosen);
});

test('los controles muestran la elección guardada', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.palette = 'papaya';
    localStorage.mode = 'light';
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Cambiar colores' }).click();
  await expect(page.getByRole('radio', { name: 'Papaya' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Claro' })).toBeChecked();
});

test('el modo sistema sigue al dispositivo', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const light = await background(page);
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await background(page)).not.toBe(light);
});

test('un valor guardado inválido deja los valores por defecto', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.palette = 'x';
    localStorage.mode = 'y';
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-js');
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'petroleo');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});

test('el selector se maneja con teclado y se cierra con Escape', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Cambiar colores' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('radio', { name: 'Papaya' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('radio', { name: 'Papaya' })).toBeHidden();
});
