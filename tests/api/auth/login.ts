import { APIRequestContext, expect } from '@playwright/test';

export async function login(request: APIRequestContext): Promise<string> {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    throw new Error('Set ADMIN_USERNAME and ADMIN_PASSWORD before running the API login test.');
  }

  const response = await request.post('/auth/login', {
    data: { username, password },
  });
  expect(response.status()).toBe(200);

  const setCookie = response.headers()['set-cookie'];
  const token = setCookie?.match(/(?:^|;\s*)token=([^;]+)/)?.[1];
  if (!token) {
    throw new Error('Login did not return an API token.');
  }
  return token;
}
