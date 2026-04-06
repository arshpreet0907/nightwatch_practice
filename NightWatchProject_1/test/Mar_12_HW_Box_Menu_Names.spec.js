const { openApp, login, logout, exitBrowser } = require('../pages/BoxPage');
const locators = require('../resources/box/locator.json');

describe("Box find all menu items and get text", function () {

    before(function (browser) {
        openApp(browser);
        login(browser);
    });

    after(function (browser) {
        logout(browser);
        exitBrowser(browser);
    });

    test("Find all menus and get name of each", async function (browser) {

        browser.pause(5000);
        await browser.click('xpath', "//span[contains(text(), 'More')]");
        const allMenus = await browser.element
        .findAll({ selector: "//a[@role='menuitem']//span/span", locateStrategy: 'xpath' });

        const count = await allMenus.count();
        console.log("Total menus found:", count);

        for (let i = 1; i < count; i++) {
            const folderElement = await allMenus.nth(i);
            const folderText = await folderElement.getText();
            console.log(`Folder ${i + 1}: ${folderText}`);
        }
    });
});