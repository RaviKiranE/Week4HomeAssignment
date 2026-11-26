import { expect, test } from "@playwright/test";

test('Learn handle frames',async({page})=>{

await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm')


let frame =page.frameLocator('#iframeResult')

await page.waitForLoadState("domcontentloaded")

frame.getByRole('button',{name:'Try it',exact:true}).click();

page.on('dialog',async(alert)=>{
    console.log(alert.message())
    await alert.accept()   
   })

expect(frame.locator("#demo")).toContainText("You pressed OK!")

})