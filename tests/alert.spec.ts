

import { test } from '@playwright/test';
import { HomePage } from '../page/Homepage';

test('Alert Test', async ({ page }) => {
  const home = new HomePage(page);

  await home.goto();

  page.on('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();
  });

  await home.clickAlert();
});