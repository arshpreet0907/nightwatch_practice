const { openApp, login, logout, exitBrowser } = require('../pages/BoxPage');
const locators = require('../resources/box/locator.json');

describe("Box find all and get text", function () {

    before(function (browser) {
        openApp(browser);
        login(browser);
    });

    after(function (browser) {
        logout(browser);
        exitBrowser(browser);
    });

    test("Find all folders and get name of each", async function (browser) {

        const allFolders = browser.element
        .findAll({ selector: locators.filesList.allFolderNames, locateStrategy: 'xpath' });

        const count = await allFolders.count();
        console.log("Total folders found:", count);

        for (let i = 0; i < count; i++) {
            const folderElement = await allFolders.nth(i);
            // can also use browser.getText() here instead of using getText method with element or path as parameter
            // browser.getText(); // this takes the element as parameter and returns the text of that element
            const folderText = await folderElement.getText();
            console.log(`Folder ${i + 1}: ${folderText}`);
        }
    });

    test("Print all new menu item texts", async function (browser) {

        await browser.element
        .find({ selector: locators.newMenu.newButton, locateStrategy: 'xpath' })
        .click();

        await browser.waitForElementVisible({
            selector: locators.newMenu.allMenuItems,
            locateStrategy: 'xpath'
        });

        const menuItems = browser.element
            .findAll({ selector: locators.newMenu.allMenuItems, locateStrategy: 'xpath' });

        const count = await menuItems.count();
        console.log("Total menu items found:", count);

        for (let i = 0; i < count; i++) {
            const item = await menuItems.nth(i);
            const text = await item.getText();
            console.log(`Menu item ${i + 1}: ${text}`);
        }
        browser
        .useXpath()
        .sendKeys('//body', browser.Keys.ESCAPE);
    });

});