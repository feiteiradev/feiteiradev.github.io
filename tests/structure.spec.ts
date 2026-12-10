import { test, expect } from '@playwright/test';

// The sitemap: a personal home (portrait hero, projects, contact), one /work
// page that holds apps, client work and three concepts, and an /apps index.
// /services still exists but left the menu in Dec 2026. Mirrors
// ROUTE_SLUGS in src/lib/routes.ts.
const SLUG = {
  work: { en: 'work', pt: 'trabalho' },
  services: { en: 'services', pt: 'servicos' },
  resume: { en: 'resume', pt: 'curriculo' },
  contact: { en: 'contact', pt: 'contacto' },
} as const;
const REMOVED = { en: ['about', 'skills', 'showcase', 'case-studies'], pt: ['sobre', 'competencias', 'trabalhos', 'casos'] };

for (const locale of ['en', 'pt'] as const) {
  test(`/${locale}/ leads to the projects, the CV and the apps`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    const main = page.locator('main');
    await expect(main.locator(`a[href="/${locale}/${SLUG.resume[locale]}/"]`).first()).toBeVisible();
    await expect(main.locator(`a[href="/${locale}/${SLUG.work[locale]}/"]`).first()).toBeVisible();
    for (const app of ['x', 'y']) {
      await expect(main.locator(`a[href="https://feitxyz.com/${locale}/${app}/"]`).first()).toBeVisible();
    }
  });

  test(`/${locale} work page holds apps, client work and three concepts`, async ({ page }) => {
    await page.goto(`/${locale}/${SLUG.work[locale]}/`);
    await expect(page.locator('#apps')).toBeVisible();
    await expect(page.locator('#cases')).toBeVisible();
    await expect(page.locator(`#showcase a[href^="/${locale}/${SLUG.work[locale]}/"]`)).toHaveCount(3);
  });

  test(`/${locale}/apps/ shows feit's two apps`, async ({ page }) => {
    await page.goto(`/${locale}/apps/`);
    for (const app of ['x', 'y']) {
      await expect(page.locator(`#apps a[href="https://feitxyz.com/${locale}/${app}/"]`).first()).toBeVisible();
    }
  });

  test(`/${locale} header links every section`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    const hrefs = await page.locator('header a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    for (const key of ['work', 'resume', 'contact'] as const) {
      expect(hrefs).toContain(`/${locale}/${SLUG[key][locale]}/`);
    }
    expect(hrefs).toContain(`/${locale}/apps/`);
  });

  for (const slug of REMOVED[locale]) {
    test(`/${locale}/${slug}/ is no longer served`, async ({ page }) => {
      const res = await page.goto(`/${locale}/${slug}/`);
      expect(res?.ok()).toBe(false);
    });
  }
}
