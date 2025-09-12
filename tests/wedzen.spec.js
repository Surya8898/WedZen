const {test,expect,request}=require('@playwright/test');
const {endtoendpage} =require('../pages/endtoendpage.spec');
const {BasePage} = require('../Base/BasePage.spec');
const dataset = JSON.parse(JSON.stringify(require('../testdata/endtoendtestdata.json')));

let page;
var EndToEndPage;




test.beforeEach('auto login', async({browser})=>{

 const context=await browser.newContext({storageState:'State.json'});

  page=await context.newPage();

  EndToEndPage=new endtoendpage(page);
  await EndToEndPage.URLcheck(request);
  let basepage= new BasePage(page);
  await basepage.navigateTo();
  
  //await EndToEndPage.Goto();

//await page.goto("https://www.wedzen.in/");
// await context.storageState({path: 'State.json'});

 });

 test('logincheck',async()=>{


 await EndToEndPage.profileclick.click({force:true});
 const loginstatus=await EndToEndPage.logoutText.isVisible();

expect(loginstatus).toBeTruthy();
});

test('Title Check', async()=>{

const title = await page.title();
console.log(title);

 await expect(page).toHaveTitle("Wedzen - Hassle-Free Wedding Services & Planning")
 
});

for (const data of dataset)
{
test(`Basic wedding package enquiry test for ${data.name}`, async ()=>{

  //await page.locator("//div[text()='Wedding Packages']").first().click();

  await EndToEndPage.weddingselect.nth(1).click();
  await EndToEndPage.BasicwedSelect.dblclick();
  //await EndToEndPage.BasicwedSelect.click({});
  const price= await EndToEndPage.BasicwedPrice.first().textContent();
  expect(await EndToEndPage.Basicwedtitle.nth(1).isVisible()).toBeTruthy();
   await page.waitForTimeout(2000);
  await EndToEndPage.sendenquirybutton.click({ force: true });
  await EndToEndPage.sendenquirybutton.click({ force: true });
  await EndToEndPage.username.waitFor({
    state: 'visible',
    timeout:20000,
  });
  await EndToEndPage.username.fill(data.name,{TIMEOUT: 20000});
  await EndToEndPage.mobilenumber.fill(data.mobilenumber, {TIMEOUT: 20000});
  await EndToEndPage.callbackbutton.click();
 console.log(price);

});
}

test('sort by checking', async()=>{


await EndToEndPage.weddingselect.nth(1).click();

const Wedlist = await EndToEndPage.wedlistings.allTextContents();
const wedsort = Wedlist.sort()
console.log(wedsort);
//await page.waitForTimeout(20000);
await EndToEndPage.sort.click({ force: true });
await EndToEndPage.sort.click({ force: true });
await page.waitForSelector("div[role='option']", { state: "visible",timeout: 60000 });
await EndToEndPage.sortoption.click();
const Actualist=await EndToEndPage.wedlistings.allTextContents();
expect(wedsort).toEqual(Actualist);
console.log(Actualist);

});



