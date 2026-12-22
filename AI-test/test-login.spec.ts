import { expect, test } from '@playwright/test';

test('login and print the API token', async ({ request }) => {
  const username = "abc";
  const password = "xyz";
  if (!username || !password) {
    throw new Error('Set ADMIN_USERNAME and ADMIN_PASSWORD before running the API login test.');
  }

  const response = await request.post('/auth/login', {
    data: { username, password },
  });
  expect(response.status()).toBe(200);

  const responseBody = await response.text();
  let token: string | undefined;
  if (responseBody) {
    const body = JSON.parse(responseBody) as { token?: string };
    token = body.token;
  }
  token ??= response.headers()['set-cookie']
    ?.match(/(?:^|;\s*)token=([^;]+)/)?.[1];

  if (!token) {
    throw new Error('Login did not return an API token.');
  }

  console.log('Token:', token);
});
