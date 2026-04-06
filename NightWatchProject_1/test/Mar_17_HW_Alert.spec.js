const app_url="https://the-internet.herokuapp.com/javascript_alerts"
const app_title="The Internet"

const locators={
    "javascript_alerts":"//h3[text()='JavaScript Alerts']",
    "jsAlert":"//button[@onclick='jsAlert()']",
    "jsConfirm":"//button[@onclick='jsConfirm()']",
    "jsPrompt":"//button[@onclick='jsPrompt()']",
    "resultMsg":"//p[@id='result']",
}
describe('Mar_17_HW_Alert', () => {
    this.tags=['alerts']
    before(async function(browser) {
        await browser.url(app_url);
        await browser.assert.titleEquals(app_title,"Title verified");
        browser.useXpath();
    });

    const acceptMsg="You successfully clicked an alert";
  it('JS alert', async function (browser) {
        await browser.assert.elementPresent({selector:locators.javascript_alerts,locateStrategy:"xpath"})
        await browser.waitForElementVisible(locators.jsAlert);
        await browser.click(locators.jsAlert);

        await browser.alerts.accept(()=>{
            console.log("JS alert is accepted");
        });

        const confirmMsg= await browser.getText(locators.resultMsg);
        const actualMsg= acceptMsg;
        browser.assert.equal(actualMsg,confirmMsg);
  });
  const confirm=true;
  const okMsg='You clicked: Ok';
  const confirmUserMsg="You clicked: Cancel";
  it('JS confirm', async function (browser) {
        await browser.assert.elementPresent({selector:locators.javascript_alerts,locateStrategy:"xpath"})
        await browser.waitForElementVisible(locators.jsConfirm);
        await browser.click(locators.jsConfirm);

        if(confirm)
            await browser.alerts.accept(()=>{
                console.log("JS confirm is accepted");
            });
        else
            await browser.alerts.dismiss(()=>{
                console.log("JS confirm is dismissed");
            });

        const confirmMsg= await browser.getText(locators.resultMsg);
        const actualMsg= confirm ? okMsg : confirmUserMsg;
        browser.assert.equal(actualMsg,confirmMsg);    
  });

  const msg="Hello";
  const accept=true;
  const promptMsg="You entered: ";
  it('JS prompt', async function (browser) {
        await browser.assert.elementPresent({selector:locators.javascript_alerts,locateStrategy:"xpath"})
        await browser.waitForElementVisible(locators.jsPrompt);
        await browser.click(locators.jsPrompt);

        if(accept){
            await browser.alerts.setText(msg,()=>{
                console.log(`text is set to Js prompt: ${msg}`);
            });
            await browser.alerts.accept(()=>{
                console.log("JS prompt is accepted");
            });
        }
        else{
            await browser.alerts.dismiss(()=>{
                console.log("JS prompt is dismissed");
            });
        }
        const confirmMsg= await browser.getText(locators.resultMsg);
        const actualMsg= accept ? promptMsg + msg : promptMsg+"null";
        browser.assert.equal(actualMsg,confirmMsg+"123");    
  });
  after(async function (browser) {
    browser.end();
  });
});