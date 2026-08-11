import { test, expect } from '@playwright/test';
//write test name and make test structure using function 

test('Demo Login Test 1', async ({ page }) => {

    //go to website
  await page.goto('https://demo.applitools.com/');
  await page.pause();

  //urname locator 
  await page.locator('[placeholder="Enter your username"]').fill('Raghav');
  await page.locator('[placeholder="Enter your password"]').fill('1234');

  //login button action 
  await page.locator('text=Sign in').click();

});