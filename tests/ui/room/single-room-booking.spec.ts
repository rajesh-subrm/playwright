import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, request, test } from '@playwright/test';
import { bookBaseURL } from '../../../playwright.config';

test.use({ timezoneId: 'UTC' });
test.describe.configure({ mode: 'serial' });

let guest;

test.beforeAll(async () => {
  guest = JSON.parse(await readFile(resolve(__dirname, '..', '..', '..', 'test-data', 'single-room-data.json'), 'utf8'));
});

test('check availability and book a room', async ({ page }) => {
  const { Checkin: checkIn, Checkout: checkOut, Room: roomType } = guest;

  await page.goto('/');

  await page.locator('label[for="checkin"]').locator('..').getByRole('textbox').fill(checkIn.split('-').reverse().join('/'));
  await page.locator('label[for="checkout"]').locator('..').getByRole('textbox').fill(checkOut.split('-').reverse().join('/'));

  await page.getByRole('button', { name: 'Check Availability' }).click();

  const roomCard = page.locator('.room-card').filter({
    has: page.locator('.card-title').and(page.getByRole('heading', { name: roomType, exact: true })),
  }).first();
  await roomCard.getByRole('link', { name: 'Book now' }).click();

  await expect(page.getByRole('heading', { name: `${roomType} Room`, level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Reserve Now' }).click();
  await expect(page.getByRole('textbox', { name: 'Firstname' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Firstname' }).fill(guest.firstName);
  await page.getByRole('textbox', { name: 'Lastname' }).fill(guest.LastName);
  await page.getByRole('textbox', { name: 'Email' }).fill(guest.Email);
  await page.getByRole('textbox', { name: 'Phone' }).fill(guest.Phone);
  await page.getByRole('button', { name: 'Reserve Now' }).click();
  await expect(page.getByText('Booking Confirmed', { exact: true })).toBeVisible();
});

test.afterAll('delete the booking', async () => {
  const authFile = resolve(__dirname, '..', 'auth', 'admin.json');
  const bookingRequest = await request.newContext({
    baseURL: bookBaseURL,
    storageState: authFile,
  });

  const response = await bookingRequest.get('/booking/');
  expect(response.status()).toBe(200);
  const resp = await response.json();
  const matches = resp.bookings.filter(
    (item) => item.firstname === guest.firstName && item.lastname === guest.LastName,
  );
  expect(matches, 'Expected exactly one booking for the guest in single-room-data.json').toHaveLength(1);
  const booking = matches[0];
  expect(booking.bookingid).toEqual(expect.any(Number));

  const delResponse = await bookingRequest.delete(`/booking/${booking.bookingid}`);
  await expect(delResponse).toBeOK();
});