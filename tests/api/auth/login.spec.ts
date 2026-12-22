import { test } from '@playwright/test';
import { login } from './login';

test('login and save the API token', async ({ request }) => {
  process.env.TOKEN = await login(request);
});
