import { test, expect } from '@playwright/test';

// /apps is the feit showcase: X and Y, each linking to its own page on
// feitxyz.com, which holds the apps' support and privacy. The per-app pages
// that used to live here (Crudo, Feit-Y) were removed in Dec 2026.
const LOCALES = ['en', 'pt'] as const;

for (const locale of LOCALES) {
  test(`/${locale}/apps/ shows X and Y, each linking to feitxyz.com`, async ({ page }) => {
    await page.goto(`/${locale}/apps/`);
    for (const app of ['x', 'y']) {
      await expect(page.locator(`#apps a[href="https://feitxyz.com/${locale}/${app}/"]`).first()).toBeVisible();
    }
    await expect(page.locator(`#apps a[href="https://feitxyz.com/${locale}/"]`)).toBeVisible();
  });

  for (const gone of ['crudo', 'feit-y']) {
    test(`/${locale}/apps/${gone}/ is no longer served`, async ({ page }) => {
      const res = await page.goto(`/${locale}/apps/${gone}/`);
      // Not 404 specifically: under output: "export" the dev server answers an
      // unlisted path with 500, while GitHub Pages serves 404.html.
      expect(res?.ok()).toBe(false);
    });
  }
}
