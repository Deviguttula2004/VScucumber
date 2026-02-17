const{ Given ,When ,Then ,Before,After,setDefaultTimeout}=
require('@cucumber/cucumber');

const{chromium,expect}= require("@playwright/test");
const { before } = require("node:test");


setDefaultTimeout(60*1000);
let page,browser,context;
Before(async function(){
browser=await chromium.launch({headless:false});
const context=await browser.newContext();

page = await context.newPage();
});

 
       
         Given('brower is open', async function () {
           console.log("browser launched");
        
         });
       
  
       
         Given('user is on google search page', async function () {
       await page.goto('https://www.google.com/');
           
         });
       
  
       
         When('user enters atleast in search page', async function () {
           //await page.fill('textarea[name="q"]','playwright');
           //await page.keyword.press('enter');
         });
       
   
       
         Then('user is navigated to search results', async function () {
           
           });
        
         



