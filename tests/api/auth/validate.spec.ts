import { expect, test } from '@playwright/test';
import { authBaseURL } from '../../../playwright.config';

test.use({ baseURL: authBaseURL });

test('validate token through the protected API', async ({ request }) => {
  const token = process.env.TOKEN;
  if (!token) {
    throw new Error('TOKEN is missing; run the API login setup first.');
  }

  const response = await request.post('/auth/validate', {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    data: { token : token },
  });

  expect(response.status()).toBe(200);
});
