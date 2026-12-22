// set ADMIN_USERNAME=admin set ADMIN_PASSWORD=password

import { stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

const authFile = resolve(__dirname, 'admin.json');

test('authenticate admin and save storage state', async ({ page }) => {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error('Set ADMIN_USERNAME and ADMIN_PASSWORD before running authentication setup.');
  }

  await page.goto('/admin');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/admin\/rooms$/);

  await page.context().storageState({ path: authFile });
  expect((await stat(authFile)).isFile()).toBe(true);
});
