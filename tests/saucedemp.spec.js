import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('https://www.saucedemo.com');
});

//test 1 
test('user can logn with valid credentials', async ({ page }) => {
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory/);  
});
// Test 2 - Locked out user
test('locked out user sees error message', async ({ page }) => {
  await page.fill('#user-name', 'locked_out_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// Test 3 - Empty login
test('empty login shows error', async ({ page }) => {
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

//Test 4 - Wrong password error
test('user inputs wrong password', async ( { page } ) => {
      await page.fill('#user-name', 'standard_user');
      await page.fill('#password', 'wrong-password');
      await page.click('#login-button');
      await expect(page.locator('[data-test="error"]')).toBeVisible();
});

//Test 5 - Wrong user name
test('user inputs wrong user name', async ( { page } ) => {
      await page.fill('#user-name', 'wrong_username');
      await page.fill('#password', 'secret_sauce');
      await page.click('#login-button');
      await expect(page.locator('[data-test="error"]')).toBeVisible();
});

//Test 6 - SQL injection attempt in login fields
test('SQL injection attempt', async ( { page } ) => {
      await page.fill('#user-name', "' OR '1'='1");
      await page.fill('#password', 'sql_inject');
      await page.click('#login-button');
      await expect(page.locator('[data-test="error"]')).toBeVisible();
});