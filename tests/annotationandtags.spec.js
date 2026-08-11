import {test} from '@playwright/test'

test.skip('skip test',async({page})=>{

});

test('not ready yet',async({page})=>{
    test.fail();

});

// Tags

test('Test login page @smoke', async ({ page }) => {
  // ...
});