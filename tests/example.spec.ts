// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.setDefaultTimeout(30 * 1000)
//   await page.goto('http://localhost:3000/signin');
//   const username = page.getByLabel('username')
//   const password = page.getByLabel('password')
//   await username.fill('Heath93')
//   await password.fill('s3cret')
//   const loginButton = page.getByRole('button', {name: 'SIGN IN'})
//   await loginButton.click();
//   await page.waitForTimeout(3000);
//   await page.reload();
//   await page.waitForTimeout(3000);
//   await page.goto('http://localhost:3000/user/settings')
//   await page.waitForTimeout(3000);
//   await page.goBack();
//   await page.waitForURL('http://localhost:3000')
//   await page.goForward();
//   await page.pause();
// });

// import { test, expect } from '@playwright/test';

// test('alert', async ({ page }) => {
//   await page.goto('https://practice.expandtesting.com/js-dialogs');
//   await page.getByRole('button', {name: 'Js Alert'}).click()
//   await page.waitForTimeout(3000)
//   page.on('dialog', dialog=> console.log(dialog.message()))

// });
import { test, expect } from '@playwright/test';

test('TC1', async ({ page }) => {
  await page.setDefaultTimeout(30 * 1000)
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC2', async ({ page }) => {
  await page.setDefaultTimeout(30 * 1000)
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL(/.*inventory.html/);
  const products = page.locator('.inventory_item');
  const count = await products.count();
  expect(count).toBe(6);
});

test('TC3', async ({ page }) => {
  await page.setDefaultTimeout(30 * 1000)
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL(/.*inventory.html/);
  const prices = page.locator('.inventory_item_price');
  const count = await prices.count();
  expect(count).toBe(6);
  for (let i = 0; i < count; i++) {
    const priceText = await prices.nth(i).innerText();
    expect(priceText).toMatch(/^\$\d+\.\d{2}$/); //cai nay e tham khao chatgpt =))
  }
});

test('TC4', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(3000);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
