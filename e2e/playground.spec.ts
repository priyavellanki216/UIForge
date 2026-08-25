import { expect, test } from '@playwright/test';

test('configures a component and switches to a mobile preview', async ({ page }) => {
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('requestfailed', (request) => {
    failedRequests.push(`${request.method()} ${request.url()}`);
  });

  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Button.' })).toBeVisible();
  const loadingToggle = page.getByRole('button', { name: 'Loading' });
  await loadingToggle.click();
  await expect(loadingToggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: /saving changes/i })).toBeDisabled();

  await page.getByRole('button', { name: 'Input' }).click();
  await expect(page.getByRole('textbox', { name: 'Project name' })).toBeVisible();

  await page.getByRole('button', { name: 'Mobile' }).click();
  await expect(page.locator('.preview-surface.viewport-mobile')).toBeVisible();

  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});
