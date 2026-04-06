const { openApp, login, createFolder, deleteFolder, logout, exitBrowser } = require('../pages/BoxPage');

describe("Box App Tests", function () {

    before(function (browser) {
        openApp(browser);
        login(browser);
    });

    after(function (browser) {
        logout(browser);
        exitBrowser(browser);
    });

    test("Create and Delete Folder", function (browser) {
        const randomNumber = Math.floor(Math.random() * 1000) + 1;
        const newFolderName = "check_" + randomNumber;
        createFolder(browser, newFolderName);
        deleteFolder(browser, newFolderName);
    });

});