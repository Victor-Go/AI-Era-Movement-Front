import { expect, test } from '@playwright/test';

const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'ru', 'it', 'es', 'pt'];

// Desktop header must stay on one line (single 68px bar) in every locale at the first desktop width.
for (const w of [1280, 1440]) {
  test(`header stays on one line at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 800 });
    for (const l of locales) {
      await page.goto(`/${l}/`);
      const h = await page.locator('header').evaluate((e) => e.getBoundingClientRect().height);
      expect(h, `${l} header height`).toBeLessThanOrEqual(70);
      const wrapped = await page.locator('header .header-bar').evaluate((bar) =>
        [...bar.querySelectorAll('a')].filter((a) => a.getClientRects().length > 0 && a.getBoundingClientRect().height > 50).length);
      expect(wrapped, `${l} wrapped links`).toBe(0);
    }
  });
}
