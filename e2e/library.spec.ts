import { expect, test } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/__test/reset');
  expect(res.ok()).toBe(true);
});

test('renders empty library, adds series from search, and supports grid/table views & filtering', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Library' })).toBeVisible();
  await expect(page.getByText('Your manga library is empty.')).toBeVisible();
  await expect(page.locator('aside').getByText('sqlite')).toBeVisible();

  // Navigate to Add Manga
  await page.getByRole('navigation').getByRole('link', { name: 'Add Manga' }).click();
  await expect(page.getByRole('heading', { name: 'Add Manga' })).toBeVisible();

  // Search mock MangaDex catalog
  await page.getByPlaceholder(/Search by manga title/i).fill('Chainsaw');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page.getByRole('heading', { name: 'Chainsaw Man' })).toBeVisible();
  await page.getByRole('button', { name: 'Add to Library' }).click();

  // Configure modal & submit
  await expect(page.getByText('Configure monitoring & source defaults')).toBeVisible();
  await page.getByRole('button', { name: 'Add Series' }).click();

  // Redirects to Series Detail page with synced chapters and linked WeebCentral source
  await expect(page).toHaveURL(/\/series\/.+/);
  await expect(page.getByRole('heading', { name: 'Chainsaw Man' })).toBeVisible();
  await expect(page.getByText('Chapters (2)')).toBeVisible();
  await expect(page.getByText('Dog & Chainsaw')).toBeVisible();
  await expect(page.getByText('weebcentral').first()).toBeVisible();

  // Return to Library and test Grid + Table views + filter
  await page.getByRole('link', { name: 'Library' }).click();
  await expect(page.getByText('1 series tracked')).toBeVisible();
  await expect(page.getByRole('link', { name: /Chainsaw Man/i })).toBeVisible();

  await page.getByTitle('Table View').click();
  await expect(page.getByRole('columnheader', { name: 'Size on Disk' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Chainsaw Man' })).toBeVisible();

  await page.getByPlaceholder('Filter library...').fill('Nonexistent');
  await expect(page.getByText('No series match the current filter.')).toBeVisible();

  await page.getByPlaceholder('Filter library...').fill('Chainsaw');
  await expect(page.getByRole('link', { name: 'Chainsaw Man' })).toBeVisible();
});
