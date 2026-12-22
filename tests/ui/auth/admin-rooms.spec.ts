import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

const authFile = resolve(__dirname, 'admin.json');

test.use({ storageState: authFile });

test('click Front Page from the admin rooms page', async ({ page }) => {
  await page.goto('/admin/rooms');
  await expect(page).toHaveURL(/\/admin\/rooms$/);

  await page.getByRole('link', { name: 'Front Page', exact: true }).click();

  await page.waitForURL('/');
  await expect(page).toHaveURL('/');
});
