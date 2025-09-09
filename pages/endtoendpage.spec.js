class endtoendpage{


constructor(page){
    
    
this.page=page;
this.profileclick=this.page.locator(".cursor-pointer");
this.logoutText=this.page.locator("//div[text()='Logout']");
this.weddingselect=this.page.getByText("Wedding Packages");
//this.BasicwedSelect=this.page.locator("//*[text()='Basic Wedding Package']")
this.BasicwedSelect=this.page.locator("//div[text()='Basic Wedding Package']")
this.BasicwedPrice=this.page.locator("div.flex-grow div.items-center p");
this.Basicwedtitle=this.page.locator("text='Basic Wedding Package'");
this.sendenquirybutton=this.page.getByRole('button',{ name: 'Send Enquiry' });
this.username=this.page.locator("[placeholder='Enter name']");
this.mobilenumber=this.page.locator("[placeholder='Enter mobile number']");
this.callbackbutton=this.page.locator('text=Get a call back');
this.wedlistings=this.page.locator('p.text-base.text-base.font-bold');
this.sort=this.page.locator("[viewBox='0 0 16 16']");
this.sortoption=this.page.getByRole('option', { name: 'Low to High' });

}

async Goto ()
{
return this.page.goto("https://www.wedzen.in/");

}

 async checkUrl(playwrightcontext,URL){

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



   async URLcheck(request){
    this.request=request
    const apiContext = await this.request.newContext();
    const isUrlWorking = await this.checkUrl(apiContext, 'https://www.wedzen.in/');
    console.log(isUrlWorking)
    if (!isUrlWorking) {
      throw new Error('URL is broken. Stopping tests.');
    }
    
  };

}

module.exports = {endtoendpage};