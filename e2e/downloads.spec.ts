import { expect, test } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/__test/reset');
  expect(res.ok()).toBe(true);
});

test('downloads chapter via Wanted & Queue SSE, verifies CBZ on detail page, deletes file, and links source', async ({
  page,
  request,
}) => {
  // Seed Chainsaw Man via API
  const addRes = await request.post('/api/v1/series', {
    data: {
      mangadexId: 'md-csm',
      monitored: true,
      monitorMode: 'all',
      preferredLanguage: 'en',
    },
  });
  expect(addRes.status()).toBe(201);
  const added = (await addRes.json()) as { series: { id: string } };
  const seriesId = added.series.id;

  // Open Wanted and grab Ch. 1
  await page.goto('/wanted');
  await expect(page.getByRole('heading', { name: 'Wanted' })).toBeVisible();
  await expect(page.getByText('Ch. 1')).toBeVisible();
  await expect(page.getByText('Ch. 2')).toBeVisible();

  await page.getByRole('button', { name: 'Grab' }).first().click();

  // Check Activity Queue completes via live SSE and appears in History
  await page.getByRole('link', { name: 'Activity' }).click();
  await expect(page.getByRole('heading', { name: 'Activity' })).toBeVisible();
  await expect(page.getByText('completed').first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText('100%').first()).toBeVisible();

  await page.getByRole('button', { name: /History/i }).click();
  await expect(page.getByText(/Downloaded Chainsaw Man Ch\. 1/i)).toBeVisible();

  // Verify Series Detail shows Ch. 1 downloaded, then delete CBZ file
  await page.goto(`/series/${seriesId}`);
  const ch1Row = page.locator('tr', { hasText: 'Dog & Chainsaw' });
  await expect(ch1Row.getByText('downloaded')).toBeVisible();

  await ch1Row.getByTitle('Delete CBZ file').click();
  await expect(ch1Row.getByText('missing')).toBeVisible();

  // Open Link Source modal and link the Digital Colored WeebCentral entry
  await page.getByRole('button', { name: 'Link Source', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Link Download Source' })).toBeVisible();

  const modal = page.locator('div.fixed');
  const coloredRow = modal.locator('div.rounded-lg', {
    hasText: 'Chainsaw Man (Digital Colored)',
  });
  await expect(coloredRow).toBeVisible();
  await coloredRow.getByRole('button', { name: 'Link', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Link Download Source' })).not.toBeVisible();
  await expect(page.getByText('Chainsaw Man (Digital Colored)')).toBeVisible();
});
