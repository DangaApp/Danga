import { expect, test } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/__test/reset');
  expect(res.ok()).toBe(true);
});

test('persists naming & webhook settings and enforces optional forms authentication', async ({
  page,
}) => {
  await page.goto('/settings');
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();

  // Media & Naming tab
  await page.getByRole('button', { name: 'Media & Naming' }).click();
  const chapterInput = page.locator('input[type="text"]').nth(1);
  await chapterInput.fill('{Series Title} - c{Chapter:000}');
  await expect(page.getByText('Chainsaw Man/Chainsaw Man - c012.5.cbz')).toBeVisible();

  await page.getByRole('button', { name: 'Save Media Settings' }).click();
  await expect(page.getByText('Settings saved.')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: 'Media & Naming' }).click();
  await expect(page.locator('input[type="text"]').nth(1)).toHaveValue(
    '{Series Title} - c{Chapter:000}',
  );

  // Connections tab
  await page.getByRole('button', { name: 'Connections' }).click();
  await page.getByRole('button', { name: 'Add Connection' }).click();
  await expect(page.getByPlaceholder('http://komga:25600')).toBeVisible();
  await page.getByRole('button', { name: 'Save Connections' }).click();
  await expect(page.getByText('Settings saved.')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: 'Connections' }).click();
  await expect(page.getByPlaceholder('http://komga:25600')).toBeVisible();

  // General & Auth tab -> enable forms login
  await page.getByRole('button', { name: 'General & Auth' }).click();
  await page.locator('select').selectOption('forms');
  await page.locator('input[type="text"]').nth(1).fill('admin');
  await page.locator('input[type="password"]').fill('password123');
  await page.getByRole('button', { name: 'Save General Settings' }).click();

  // Saving forms auth invalidates auth-status and immediately locks UI behind AuthGate
  await expect(page.getByText('Sign in to continue')).toBeVisible();
  await expect(page.getByAltText('Danga')).toBeVisible();

  // Reload keeps AuthGate active
  await page.reload();
  await expect(page.getByText('Sign in to continue')).toBeVisible();

  // Wrong password rejected
  await page.locator('input[type="text"]').fill('admin');
  await page.locator('input[type="password"]').fill('wrongpass');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByText('Invalid username or password')).toBeVisible();

  // Valid credentials sign in (returns to current route /settings, then navigate to Library)
  await page.locator('input[type="password"]').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await page.getByRole('link', { name: 'Library' }).click();
  await expect(page.getByRole('heading', { name: 'Library' })).toBeVisible();

  // Sign out returns to AuthGate
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByText('Sign in to continue')).toBeVisible();
});
