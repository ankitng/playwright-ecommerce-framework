import { test, expect } from '@playwright/test';

test('home page has correct title', async ({ page }) => {
  await page.goto('https://automationexercise.com');
  await expect(page).toHaveTitle(/Automation Exercise/);
});

test('seven actions on the login page', async ({ page }) => {
  // 1. NAVIGATE: open the page
  await page.goto('https://automationexercise.com');

  // 2. FIND: point at the Signup / Login link
  const loginLink = page.getByText('Signup / Login');

  // 3. CLICK: click what we found
  await loginLink.click();

  // 4. TYPE: fill the email and password boxes
  await page.locator('[data-qa="login-email"]').fill('ankit.test1@example.com');
  await page.locator('[data-qa="login-password"]').fill('wrong-password');

  // 5. READ: get the text of the heading into a variable
  const headingText = await page.getByText('Login to your account').textContent();
  console.log('Heading says:', headingText);

  // 6. VERIFY: check things are right
  await expect(page).toHaveURL(/login/);
  expect(headingText).toContain('Login to your account');

  // Click the Login button, then verify the error message appears
  await page.locator('[data-qa="login-button"]').click();
  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();

  // 7. WAIT: nothing to write! Playwright waited for every step by itself.
});