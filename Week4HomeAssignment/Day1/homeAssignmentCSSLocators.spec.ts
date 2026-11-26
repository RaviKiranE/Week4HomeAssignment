import { expect,test } from "@playwright/test";
test('Create Leads using CSS locators',async({page})=>{
await page.goto('https://leaftaps.com/opentaps/control/main')

    await page.locator('input').first().fill('Demosalesmanager')

    await page.locator('[name="PASSWORD"]').fill('crmsfa')
   
    await page.locator('.decorativeSubmit').click()

    await page.locator('text=CRM/SFA').click()

    await page.locator('.sectionTabButtonUnselected a').first().click()
 
    await page.locator('.shortcuts li a').nth(1).click()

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

//Getting failure on asssertion below
await expect.soft("#viewLead_companyName_sp").toContain("testleaf")

await expect.soft("viewLead_firstName_sp").toContain("Ravi")

await expect.soft("viewLead_lastName_sp").toContain("kiran")

let pageTitle =  await page.title()

console.log(pageTitle);
})

test('Edit Leads using CSS locators',async({page})=>{
await page.goto('https://leaftaps.com/opentaps/control/main')

    await page.locator('input').first().fill('Demosalesmanager')

    await page.locator('[name="PASSWORD"]').fill('crmsfa')
   
    await page.locator('.decorativeSubmit').click()

    await page.locator('text=CRM/SFA').click()

    await page.locator('.sectionTabButtonUnselected a').first().click()

    await page.locator('.shortcuts li a').nth(2).click()

     await page.getByRole('textbox',{name:'First name:',exact:true}).fill("Ravi")

     await page.getByRole('button',{name:'Find Leads',exact:true}).click()

    await page.locator('tr a.linktext').first().click()

    await page.locator('a[href="updateLeadForm?partyId=10358"]').click()

    await page.locator('#updateLeadForm_companyName').fill("TVSS")

    await page.locator('#updateLeadForm_annualRevenue').fill("200000")

    await page.locator('#updateLeadForm_departmentName').fill("SDET")

    await page.locator('#updateLeadForm_description').fill("test Edit")

    await page.locator('[name=submitButton]').first().click()

 await page.waitForLoadState('domcontentloaded')

//Getting failure on asssertion below
await expect.soft("#viewLead_companyName_sp").toContain("TVSS")

await expect.soft("#viewLead_annualRevenue_sp").toContain("200000")

await expect.soft("#viewLead_description_sp").toContain("test Edit")

await expect.soft("#viewLead_departmentName_sp").toContain("SDET")

    let pageTitle =  await page.title()
    console.log(pageTitle);
})
