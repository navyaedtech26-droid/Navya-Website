import { test, expect } from '@playwright/test';

/**
 * Navigation through the desktop navbar. The nav links live inside the
 * <header> and are only shown at the `lg` breakpoint (>=1024px); the default
 * desktop devices in playwright.config.ts use a 1280px viewport, so they are
 * visible. Scoping to `header` avoids matching the same labels in the footer.
 * "Services", "Solutions", and "Industries" are mega-menu triggers (buttons),
 * not plain links, so they're covered separately below.
 */
const navTargets: { label: string; path: RegExp; title: RegExp }[] = [
  { label: 'About', path: /\/about$/, title: /About \| Navya EdTech/ },
  { label: 'Contact', path: /\/contact$/, title: /Contact \| Navya EdTech/ },
];

for (const { label, path, title } of navTargets) {
  test(`navbar link "${label}" navigates to the right page`, async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page
      .locator('header')
      .getByRole('link', { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(title);
  });
}

test('the "Services" mega menu opens and links to a service page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const header = page.locator('header');
  await header.getByRole('button', { name: 'Services', exact: true }).hover();
  // Each mega-menu item is a single link whose accessible name is its title
  // plus its description, so match the title as a prefix rather than exactly.
  await header
    .getByRole('link', { name: /^Custom software development/ })
    .click();
  await expect(page).toHaveURL(/\/services\/custom-software-development$/);
});

test('the logo returns to the home page', async ({ page }) => {
  await page.goto('/about', { waitUntil: 'domcontentloaded' });
  await page.locator('header').getByRole('link', { name: 'Navya EdTech home' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page).toHaveTitle(/Navya EdTech \| Enterprise IT Services & Software Development in Nepal/);
});

test('the "Book Free Consultation" button opens the consultation popup with required fields', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('header').getByRole('button', { name: 'Book free consultation' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel(/Full name/)).toBeVisible();
  await expect(dialog.getByLabel(/Work email/)).toBeVisible();
  await expect(dialog.getByLabel(/Phone \/ WhatsApp/)).toBeVisible();
  await expect(dialog.getByLabel(/What do you need help with/)).toBeVisible();
  await expect(dialog.getByLabel(/Preferred consultation timing/)).toBeVisible();
  await expect(dialog.getByLabel(/Project or challenge summary/)).toBeVisible();

  await dialog.getByRole('button', { name: 'Request consultation' }).click();
  await expect(dialog.getByText('Full name is required.')).toBeVisible();
});

test('Insights link is in the footer only and navigates to /blog', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('header').getByRole('link', { name: 'Insights', exact: true })).toHaveCount(0);
  await page.locator('footer').getByRole('link', { name: 'Insights', exact: true }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page).toHaveTitle(/Insights \| Navya EdTech/);
});
