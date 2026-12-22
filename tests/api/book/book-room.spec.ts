import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, request, test } from '@playwright/test';
import { authBaseURL, bookBaseURL } from '../../../playwright.config';
import { login } from '../auth/login';

test.use({ baseURL: bookBaseURL });

test.describe('bookings', () => {
  let token: string;

  test.beforeAll(async () => {
    const authRequest = await request.newContext({ baseURL: authBaseURL });
    try {
      token = await login(authRequest);
    } finally {
      await authRequest.dispose();
    }
  });

  test('create, verify, and delete a booking', async ({ request }) => {
    const bookUrl = '/booking/';
    const bookData = JSON.parse(
      await readFile(resolve(__dirname, '..', '..', '..', 'test-data', 'book-data.json'), 'utf8'),
    );
    const response = await request.post(bookUrl, {
      headers: { Authorization: `Bearer ${token}`, Cookie: `token=${token}` },
      data: bookData,
    });
    await expect(response).toBeOK();
    const responseBody = await response.json();
    const bookingId = responseBody.bookingid;
    expect(bookingId).toEqual(expect.any(Number));

    const getResponse = await request.get(`${bookUrl}${bookingId}`, {
      headers: { Authorization: `Bearer ${token}`, Cookie: `token=${token}` }
    });
    await expect(getResponse).toBeOK();
    const booking = await getResponse.json();
    expect(booking.bookingid).toEqual(bookingId);

    const deleteResponse = await request.delete(`${bookUrl}${bookingId}`, {
      headers: { Authorization: `Bearer ${token}`, Cookie: `token=${token}` }
    });
    await expect(deleteResponse).toBeOK();
  });

  test('get bookings for room 2', async ({ request }) => {

    const bookUrl = '/booking/?roomid=2';
    const response = await request.get(bookUrl, {
      headers: { Authorization: `Bearer ${token}`, Cookie: `token=${token}` }
    });
    await expect(response).toBeOK();
  });
});