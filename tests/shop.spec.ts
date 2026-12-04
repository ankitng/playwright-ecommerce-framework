import { test, expect } from '@playwright/test';



test ('home page has correct title', async ({ page }) => {

  await page.goto('https://automationexercise.com');

  //expect paknsave logo
  await expect(page).toHaveTitle(/Automation Exercise/);
  


});
