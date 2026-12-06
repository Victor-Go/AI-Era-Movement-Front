import { expect, test } from '@playwright/test';

const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'ru', 'it', 'es', 'pt'];
const pages = ['', 'about/', 'vision/', 'principles/', 'manifesto/', 'join/', 'privacy/'];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

for (const l of locales) {
  test(`routes and lang: ${l}`, async ({ page }) => {
    for (const p of pages) {
      const res = await page.goto(`/${l}/${p}`);
      expect(res?.status(), `${l}/${p}`).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', l);
      await expect(page.locator('h1')).toHaveCount(1);
    }
  });
}

test('no horizontal overflow across widths, locales and pages', async ({ page }) => {
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const l of locales) {
      for (const p of ['', 'manifesto/', 'vision/']) {
        await page.goto(`/${l}/${p}`);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${w}px ${l}/${p}`).toBeLessThanOrEqual(0);
        // Clipped content (e.g. inside overflow:hidden) does not show up in scrollWidth.
        const clipped = await page.evaluate(() => [...document.querySelectorAll('main *, header *, footer *')]
          .filter((e) => !e.closest('svg') && !e.closest('.sr-only') && !e.closest('select') && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().right > window.innerWidth + 1)
          .map((e) => e.tagName + ':' + (e.textContent || '').slice(0, 30)).slice(0, 3));
        expect(clipped, `clipped ${w}px ${l}/${p}`).toEqual([]);
      }
    }
  }
});

test('theme: manual choice persists and applies before paint', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/en/');
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.getByRole('radio', { name: 'Dark' }).first().click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('radio', { name: 'System' }).first().click();
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('theme: system preference followed on first visit', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('language selector keeps the current page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/en/manifesto/');
  await page.locator('#lang-desktop').selectOption('de');
  await expect(page).toHaveURL(/\/de\/manifesto\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('mobile menu opens, closes on navigation and on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/en/');
  const btn = page.getByRole('button', { name: 'Open menu' });
  await btn.click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.locator('#mobile-menu').getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/en\/about\/?$/);
  await expect(page.locator('#mobile-menu')).toBeHidden();
});

test('draft declaration is clearly marked', async ({ page }) => {
  await page.goto('/en/manifesto/');
  await expect(page.getByText('Draft 0.1').first()).toBeVisible();
  await expect(page.getByText('Open for Discussion').first()).toBeVisible();
});

test('sitemap and robots exist', async ({ request }) => {
  expect((await request.get('/sitemap.xml')).ok()).toBeTruthy();
  expect((await request.get('/robots.txt')).ok()).toBeTruthy();
});
