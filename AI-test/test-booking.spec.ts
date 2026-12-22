import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

test.use({ timezoneId: 'UTC' });

test('book a single room using the test data', async ({ page }) => {
  const guest = JSON.parse(
    await readFile(resolve(__dirname, '..', '..', 'test-data', 'single-room-data.json'), 'utf8'),
  );
  const { Checkin: checkIn, Checkout: checkOut } = guest;

  await page.goto('/');
  await page.locator('label[for="checkin"]').locator('..').getByRole('textbox')
    .fill(checkIn.split('-').reverse().join('/'));
  await page.locator('label[for="checkout"]').locator('..').getByRole('textbox')
    .fill(checkOut.split('-').reverse().join('/'));

  const [availabilityResponse] = await Promise.all([
    page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname === '/ui-api/room'
        && url.searchParams.get('checkin') === checkIn
        && url.searchParams.get('checkout') === checkOut;
    }),
    page.getByRole('button', { name: 'Check Availability' }).click(),
  ]);
  expect(availabilityResponse.ok()).toBeTruthy();

  const singleRoom = page.locator('.room-card').filter({
    has: page.locator('.card-title').and(
      page.getByRole('heading', { name: 'Single', exact: true }),
    ),
  });
  await singleRoom.getByRole('link', { name: 'Book now' }).click();
  await expect(page).toHaveURL(/\/reservation\/\d+\?/);
  await expect(page).toHaveURL(new RegExp(`[?&]checkin=${checkIn}(&|$)`));
  await expect(page).toHaveURL(new RegExp(`[?&]checkout=${checkOut}(&|$)`));

  await page.getByRole('button', { name: 'Reserve Now' }).click();
  await page.getByRole('textbox', { name: 'Firstname' }).fill(guest.firstName);
  await page.getByRole('textbox', { name: 'Lastname' }).fill(guest.LastName);
  await page.getByRole('textbox', { name: 'Email' }).fill(guest.Email);
  await page.getByRole('textbox', { name: 'Phone' }).fill(guest.Phone);
  await page.getByRole('button', { name: 'Reserve Now' }).click();

  await expect(page.getByText('Booking Confirmed', { exact: true })).toBeVisible();
});
