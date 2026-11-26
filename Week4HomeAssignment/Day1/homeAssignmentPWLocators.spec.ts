import { test } from "@playwright/test";

test('Learn playwright locators',async({page})=>{
await page.goto('https://leaftaps.com/opentaps/control/main')

//Username fill
 await page.getByRole('textbox',{name:'Username',exact:true}).fill('Demosalesmanager')

 await page.getByRole('textbox',{name:'Password',exact:true}).fill('crmsfa')

 await page.getByRole('button',{name:'Login',exact:true}).click();

 await page.getByText('CRM/SFA',{exact:true}).click()

 await page.getByRole('link',{name:'Leads',exact:true}).click()

 await page.getByRole('link',{name:'Create Lead',exact:true}).click()

 await page.locator('#createLeadForm_companyName').fill("testleaf")

 await page.locator('#createLeadForm_firstName').fill("Ravi")

 await page.locator('#createLeadForm_lastName').fill("kiran")

 await page.locator('#createLeadForm_personalTitle').fill("Mr.")
 
 await page.locator('#createLeadForm_generalProfTitle').fill("SDET")

 await page.locator('#createLeadForm_annualRevenue').fill("10,00,000")

 await page.locator('#createLeadForm_departmentName').fill("QA")

 await page.locator('#createLeadForm_primaryPhoneNumber').fill("987654321")

 await page.getByText("submitButton").click

 await page.waitForLoadState('domcontentloaded')

})