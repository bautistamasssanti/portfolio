import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

type Index = { entries: Record<string, { id: string; type: string }> };

for (const mode of ['light', 'dark'])
  test(`Storybook: todas las historias cargan y pasan axe en ${mode}`, async ({ page, request }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const { entries } = (await (await request.get('/storybook/index.json')).json()) as Index;
    const ids = Object.values(entries).filter(e => e.type === 'story').map(e => e.id);
    expect(ids.length).toBeGreaterThanOrEqual(18);
    for (const id of ids)
      await test.step(id, async () => {
        await page.goto(`/storybook/iframe.html?id=${id}&viewMode=story&globals=mode:${mode}`);
        await expect(page.locator('#storybook-root > *').first()).toBeAttached();
        // Al terminar ya corrió el axe propio de Storybook, que si no choca con este.
        await page.waitForFunction(() => (window as any).__STORYBOOK_PREVIEW__?.currentRender?.phase === 'finished');
        await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
        const { violations } = await new AxeBuilder({ page }).include('#storybook-root').analyze();
        expect.soft(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target).join(' | ')}`), id).toEqual([]);
      });
  });
