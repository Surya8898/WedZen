class endtoendpage{


constructor(page){
    
    
this.page=page;
this.profileclick=page.locator(".cursor-pointer");
this.logoutText=page.locator("//div[text()='Logout']");
this.weddingselect=page.getByText("Wedding Packages");
this.BasicwedSelect=page.locator("//*[text()='Basic Wedding Package']")
this.BasicwedPrice=page.locator("div.flex-grow div.items-center p");
this.Basicwedtitle=page.locator("text='Basic Wedding Package'");
this.sendenquirybutton=page.getByRole('button',{ name: 'Send Enquiry' });
this.username=page.locator("[placeholder='Enter name']");
this.mobilenumber=page.locator("[placeholder='Enter mobile number']");
this.callbackbutton=page.locator('text=Get a call back');
this.wedlistings=page.locator('p.text-base.text-base.font-bold');
this.sort=page.locator("[viewBox='0 0 16 16']");
this.sortoption=page.getByRole('option', { name: 'Low to High' });

}

Goto (page)
{
return page.goto("https://www.wedzen.in/");

}

}

module.exports = {endtoendpage};