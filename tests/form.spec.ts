import { test } from '@playwright/test';
import { HomePage } from '../page/Homepage';
import { testData } from '../utils/testData';

test('Form Test', async ({ page }) => {
  const home = new HomePage(page);

  await home.goto();
  await home.fillForm(
    testData.name,
    testData.email,
    testData.phone,
    testData.address
  );

  await home.selectGender();
  await home.selectCheckbox();
  await home.selectCountry();
});