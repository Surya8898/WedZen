const {test,expect,request}=require('@playwright/test');
const {endtoendpage} =require('../pages/endtoendpage.spec');
const dataset = JSON.parse(JSON.stringify(require('../testdata/endtoendtestdata.json')));

//const addcookies = require('./Utils/addcookies');
//const { TIMEOUT } = require('dns');
let page;
var EndToEndPage;

//let token;

// test.beforeAll(async()=>{

//     const Reqcontext=await request.newContext();

//     const apiresponse=await Reqcontext.post("https://prod.api.wedzen.in/api/auth/verify-otp",{

//         data : {phone: "+919789464073", otp: "821263"}

//     })

// const loginresponsejson= await apiresponse.json();
// token=loginresponsejson.token;

// console.log(token);
   
// });

async function checkUrl(playwrightcontext,URL){

    const Response = await playwrightcontext.get(URL);

    console.log(URL);

    if(Response.ok()){

        console.log(`url is working: ${URL}`);
        return true;
    }
    else{

        console.log(`url is not working: ${Response.status()}`);
        return false;
    }
}

test.describe('Website Test Suite', () => {

  test.beforeAll(async ({ playwright }) => {
    const apiContext = await request.newContext();
    const isUrlWorking = await checkUrl(apiContext, 'https://www.wedzen.in/');
    console.log(isUrlWorking)
    if (!isUrlWorking) {
      throw new Error('URL is broken. Stopping tests.');
    }
    
  });

test.beforeEach('auto login', async({browser})=>{

 const context=await browser.newContext({storageState:'State.json'});
// const addcoo=new addcookies();
// await addcoo.addappcookies(page);
  page=await context.newPage();
  EndToEndPage=new endtoendpage(page);
  await EndToEndPage.Goto(page);
 await page.goto("https://www.wedzen.in/");
// await context.storageState({path: 'State.json'});

 });

 test('logincheck',async()=>{

// EndToEndPage=new endtoendpage(page);
 await EndToEndPage.profileclick.click();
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
test.only(`Basic wedding package enquiry test for ${data.name}`, async ()=>{

  //await page.locator("//div[text()='Wedding Packages']").first().click();

  await EndToEndPage.weddingselect.nth(1).click();
  await EndToEndPage.BasicwedSelect.click();
  await EndToEndPage.BasicwedSelect.click();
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

});

