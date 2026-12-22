import { expect, test } from '@playwright/test';
import { authBaseURL } from '../../../playwright.config';
import { login } from './login';

test.use({ baseURL: authBaseURL });

test('logout using an API token', async ({ request }) => {
  const token = await login(request);

  const response = await request.post('/auth/logout', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: { token : token },
  });

  expect(response.status()).toBe(200);

  const validationResponse = await request.post('/auth/validate', {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    data: { token },
  });

  expect(validationResponse.status()).toBe(403);
});
