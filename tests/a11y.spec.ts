import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { palettes } from '../lib/theme';

const pages = ['/', '/proyectos/motorsport-stats'];

for (const path of pages)
  for (const palette of palettes)
    for (const mode of ['light', 'dark'])
      test(`axe: ${path} en ${palette} ${mode}`, async ({ page }) => {
        await page.addInitScript(([p, m]) => {
          localStorage.palette = p;
          localStorage.mode = m;
        }, [palette, mode]);
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target).join(' | ')}`)).toEqual([]);
      });
