import { test, expect } from '@playwright/test';

// GitHub Pages cannot redirect on the server, so "/" is a page that sends the
// visitor to /pt/. It used to paint its fallback text first and only then
// follow its meta refresh: a flash of a different page on every visit.
test('opening / paints nothing before the Portuguese home', async ({ page }) => {
  const paints: string[] = [];
  page.on('console', (m) => {
    if (m.text().startsWith('[paint]')) paints.push(m.text().slice(8));
  });
  await page.addInitScript(() => {
    new PerformanceObserver((list) =>
      list.getEntries().forEach((e) => console.log(`[paint] ${location.pathname} ${e.name}`)),
    ).observe({ type: 'paint', buffered: true });
  });

  await page.goto('/');
  await page.waitForURL(/\/pt\/$/);
  await page.waitForLoadState('load');

  expect(paints.filter((p) => !p.startsWith('/pt/')), 'the root page must never reach the screen').toEqual([]);
});
