const {test,expect} = require('@playwright/test');

test('amazon task',async({page})=>{

    await page.goto("https://www.amazon.com/");
    await page.getByRole('button',{name:"Continue shopping"}).click();
    await page.locator('.nav-search-field #twotabsearchtextbox').fill("mobile phones");
    await page.locator("#nav-search-submit-button").click();
    await page.locator('.a-button-inner [data-action-type="DISMISS"]').click();
    const mobilediv = page.locator(".a-section.a-spacing-small.a-spacing-top-small").nth(6);
    //await page.waitForSelector(".a-section.a-spacing-small.a-spacing-top-small");
    const mobileprice= await mobilediv.locator(".a-price-whole").textContent();
    console.log(mobileprice);



});