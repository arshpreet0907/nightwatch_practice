const locators = require('../pages/boxlocators');
const URL        = 'https://app.box.com';
const EMAIL      = 'arshpreet0907singh@gmail.com';
const PASSWORD   = '#Yashkijay@123';
const TITLE_LOGIN = 'Box | Login';
const TITLE_FILES = 'Files | Powered by Box';


describe("Using Custom commands", function () {

    // test("Custom clicks", function (browser) {
        
    //     browser
    //         .navigateTo(URL)
    //         .verify.titleEquals(TITLE_LOGIN)
    //         .useXpath()
    //         .customSendKeys(locators.login.emailInput(), EMAIL)
    //         .customClick(locators.login.submitBtn(),10,10)
    //         .customSendKeys(locators.login.passwordInput(), PASSWORD)
    //         .customClick(locators.login.passwordSubmit(),10,10)
    //         .assert.titleEquals(TITLE_FILES);
    // });
    test("Custom clicks with screen shots", async function (browser) {
        try{
        browser
            .navigateTo(URL)
            .verify.titleEquals(TITLE_LOGIN);

        browser
            .useXpath()
            .customSendKeys(locators.login.emailInput(), EMAIL)
            .customClick(locators.login.submitBtn(),10,10)
        
        browser
            .customSendKeys(locators.login.passwordInput(), PASSWORD)
            .customClick(locators.login.passwordSubmit(),10,10)
            .assert.titleEquals(TITLE_FILES+"123"); // Intentionally failing the test to capture screenshot

        }catch(error){
            console.error("Error during test execution:", error);
            await browser.takeScreenshot(false);
        }
    });
});
