const locators = {
    login: {
        emailInput:     () => "//input[@id='login-email']",
        submitBtn:      () => "//button[@id='login-submit']",
        passwordInput:  () => "//input[@id='password-login']",
        passwordSubmit: () => "//button[@id='login-submit-password']",
    },
    dashboard: {
        newButton:   () => "//button[@aria-label='New' and not(@aria-disabled='true')]",
        accountMenu: () => "//button[@data-resin-target='accountmenu']",
        logoutLink:  () => "//a[@data-resin-target='logout']",
    },
    createFolder: {
        folderOption:    () => "//span[text()='Folder']",
        folderNameInput: () => "//input[@name='folder-name' and @placeholder='My New Folder']",
        submitBtn:       () => "//button[@data-resin-target='primarybutton' and @type='submit']",
        successMsg:      (folderName) => `//span[text()='"${folderName}" was created successfully.']`,
    },
    deleteFolder: {
        folderRow:   (folderName) => `//a[text()='${folderName}']/ancestor::div[contains(@class,'TableRow-focusBorder')]//input[@name='select-checkbox']`,
        folderHover: (folderName) => `//a[text()='${folderName}']`,
        trashBtn:    () => "//button[@aria-label='Trash']",
        okayBtn:     () => "//span[text()='Okay']",
        deleteMsg:   () => "//span[text()='Item successfully moved to trash.']",
    },
    newMenu: {
        newButton:    () => "//button[@aria-label='New' and not(@aria-disabled='true')]",
        allMenuItems: () => "//div[@class='bp_dropdown_menu_module_menuItemMainContent--6a142-EUA bp_dropdown_menu_module_ellipsis--6a142-EUA']",
    },
    filesList: {
        allFolderNames: () => "//div[@class='TableRow-focusBorder']",
    },
    boxNotes: {
        menuItem:           () => "//a[@role='menuitem' and @data-resin-target='boxnotes']",
        serviceIframe:      () => "//iframe[@id='service_iframe']",
        createNoteBtn:      () => "//button[@data-testid='create-note-button']",
        noteTitleInput:     () => "//div[@data-testid='notes-title-input' or contains(@class,'note-title') or @aria-label='Note title']",
        inboxBtn:           () => "//button[@aria-label='Inbox' and @data-testid='left-side-bar-inbox-button']",
        moreOptionsBtn:     () => "//button[@aria-label='Show more options']",
        deleteNoteOption:   () => "//div[contains(.,'Delete this note') and @title='Delete this note']",
        deleteNotification: () => "//div[contains(.,'Item successfully moved to trash.') and @data-testid='notification']",
    },
};

const CONFIG = {
    URL          : 'https://app.box.com',
    EMAIL        : 'arshpreet0907singh@gmail.com',
    PASSWORD     : '#Yashkijay@123',
    TITLE_LOGIN  : 'Box | Login',
    TITLE_FILES  : 'Files | Powered by Box',
    TIMEOUT      : 10000,
    LONG_TIMEOUT : 15000,
};

const BoxApp = class {

    async openApp() {
        await this.api
            .navigateTo(CONFIG.URL)
            .verify.titleEquals(CONFIG.TITLE_LOGIN);
    }

    async login() {
        await this.api
            .useXpath()
            .waitForElementPresent(locators.login.emailInput(), CONFIG.TIMEOUT)
            .sendKeys(locators.login.emailInput(), CONFIG.EMAIL)
            .click(locators.login.submitBtn())
            .waitForElementPresent(locators.login.passwordInput(), CONFIG.TIMEOUT)
            .sendKeys(locators.login.passwordInput(), CONFIG.PASSWORD)
            .click(locators.login.passwordSubmit())
            // .assert.titleEquals(CONFIG.TITLE_FILES)
            ;
    }

    async logout() {
        await this.api
            .useXpath()
            .pause(1000)
            .waitForElementVisible(locators.dashboard.accountMenu(), CONFIG.TIMEOUT)
            .click(locators.dashboard.accountMenu())
            .waitForElementVisible(locators.dashboard.logoutLink(), CONFIG.TIMEOUT)
            .click(locators.dashboard.logoutLink())
            .assert.titleEquals(CONFIG.TITLE_LOGIN);
    }

    async createFolder(folderName) {
        await this.api
            .useXpath()
            .waitForElementVisible(locators.dashboard.newButton(), CONFIG.TIMEOUT)
            .click(locators.dashboard.newButton())
            .waitForElementVisible(locators.createFolder.folderOption(), CONFIG.TIMEOUT)
            .click(locators.createFolder.folderOption())
            .waitForElementVisible(locators.createFolder.folderNameInput(), CONFIG.TIMEOUT)
            .sendKeys(locators.createFolder.folderNameInput(), folderName)
            .click(locators.createFolder.submitBtn())
            .waitForElementVisible(locators.createFolder.successMsg(folderName), CONFIG.TIMEOUT)
            .assert.textEquals(locators.createFolder.successMsg(folderName), `"${folderName}" was created successfully.`)
            .waitForElementNotPresent(locators.createFolder.successMsg(folderName), CONFIG.TIMEOUT);
    }

    async deleteFolder(folderName) {
        await this.api
            .useXpath()
            .moveToElement(locators.deleteFolder.folderHover(folderName), 0, 0)
            .pause(500)
            .waitForElementPresent(locators.deleteFolder.folderRow(folderName), CONFIG.TIMEOUT)
            .click(locators.deleteFolder.folderRow(folderName))
            .waitForElementVisible(locators.deleteFolder.trashBtn(), CONFIG.TIMEOUT)
            .click(locators.deleteFolder.trashBtn())
            .waitForElementVisible(locators.deleteFolder.okayBtn(), CONFIG.TIMEOUT)
            .click(locators.deleteFolder.okayBtn())
            .waitForElementVisible(locators.deleteFolder.deleteMsg(), CONFIG.TIMEOUT)
            .assert.textEquals(locators.deleteFolder.deleteMsg(), 'Item successfully moved to trash.')
            .waitForElementNotPresent(locators.deleteFolder.deleteMsg(), CONFIG.TIMEOUT);
    }

    async clickNotesSwitchWindow() {
        await this.api.waitForElementPresent(locators.boxNotes.menuItem(), CONFIG.TIMEOUT);
        await this.api.click('xpath', locators.boxNotes.menuItem());
        await this.api.switchToWindow({ index: 1 });
    }

    async createNote(noteName) {
        await this.api.waitForElementPresent(locators.boxNotes.serviceIframe(), CONFIG.LONG_TIMEOUT);

        const frame1 = await this.api.findElement('xpath', locators.boxNotes.serviceIframe());
        await this.api.frame(frame1);

        await this.api.waitForElementPresent(locators.boxNotes.createNoteBtn(), CONFIG.TIMEOUT);
        await this.api.click('xpath', locators.boxNotes.createNoteBtn());

        await this.api.waitForElementPresent(locators.boxNotes.noteTitleInput(), CONFIG.TIMEOUT);
        await this.api.click('xpath', locators.boxNotes.noteTitleInput());
        await this.api.keys([this.api.Keys.CONTROL, 'a']);
        await this.api.keys(this.api.Keys.DELETE);
        await this.api.setValue('xpath', locators.boxNotes.noteTitleInput(), noteName);
        await this.api.keys(this.api.Keys.ENTER);
    }

    async deleteNote() {
        await this.api.waitForElementPresent(locators.boxNotes.inboxBtn(), CONFIG.TIMEOUT);
        await this.api.click('xpath', locators.boxNotes.inboxBtn());

        await this.api.waitForElementPresent(locators.boxNotes.moreOptionsBtn(), CONFIG.TIMEOUT);
        await this.api.click('xpath', locators.boxNotes.moreOptionsBtn());

        await this.api.waitForElementPresent(locators.boxNotes.deleteNoteOption(), CONFIG.TIMEOUT);
        await this.api.click('xpath', locators.boxNotes.deleteNoteOption());

        await this.api.waitForElementPresent(locators.boxNotes.deleteNotification(), CONFIG.TIMEOUT);
        await this.api.waitForElementNotPresent(locators.boxNotes.deleteNotification(), CONFIG.TIMEOUT);

        await this.api.closeWindow();
        await this.api.switchToWindow({ index: 0 });
    }


    async exitBrowser() {
        await this.api.end();
    }
};

module.exports = {
    commands: [BoxApp]
};