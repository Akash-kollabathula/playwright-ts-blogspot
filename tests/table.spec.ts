
import { test, expect } from '@playwright/test';

test('Table Test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const rows = await page.locator('#HTML1 table tbody tr').count();

  console.log('Total rows:', rows);

  expect(rows).toBeGreaterThan(0);
});