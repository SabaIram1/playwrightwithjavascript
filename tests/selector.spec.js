import { test, expect } from '@playwright/test';

test('Selectors Demo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.pause();

  // using any object property
  await page.click('id=user-name');
  await page.locator('id=user-name').fill('Edison');
  //pic user id name locator from inspect of website and write it 
  await page.locator('[id="user-name"]').fill('Einstein');
  //it will go to id name and add einstein in  that field 

  // using CSS Selector
// #login-button

await page.locator('#login-button').click();
//inspect website and select selector copy and paste in here then click action 

// using XPath
await page.locator('xpath=//input[@id="user-name"]').fill('Faraday');
await page.locator('//input[@id="user-name"]').fill('Ramanujan');

// using Text
await page.locator('text=LOGIN').click();

});