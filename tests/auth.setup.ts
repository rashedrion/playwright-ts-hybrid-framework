import { test as setup } from '@playwright/test';
import { ApiHelper } from '../utils/apiHelper';
import { AUTH_FILE } from '../playwright.config';
import fs from 'fs';
import path from 'path';

setup('Authenticate via API and persist storageState', async ({ request, page }) => {
  const apiHelper = new ApiHelper(request);
  const { token } = await apiHelper.registerAndLoginUser();

  await page.goto('/');
  await page.evaluate((authToken) => {
    window.localStorage.setItem('auth-token', authToken);
  }, token);

  const authDir = path.dirname(AUTH_FILE);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }
  await page.context().storageState({ path: AUTH_FILE });
});
