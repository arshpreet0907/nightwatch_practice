const timeout = 10000;

const locators = {
  accountMenu:  { selector: "//button[@data-resin-target='accountmenu']",  locateStrategy: 'xpath' },
  logoutLink:   { selector: "//a[@data-resin-target='logout']",            locateStrategy: 'xpath' },
  newButton:    { selector: "//button[@aria-label='New' and not(@aria-disabled='true')]", locateStrategy: 'xpath' },

  folderOption:    { selector: "//span[text()='Folder']",                                                              locateStrategy: 'xpath' },
  folderNameInput: { selector: "//input[@name='folder-name' and @placeholder='My New Folder']",                        locateStrategy: 'xpath' },
  folderSubmitBtn: { selector: "//button[@data-resin-target='primarybutton' and @type='submit']",                      locateStrategy: 'xpath' },

  trashBtn:     { selector: "//button[@aria-label='Trash']",               locateStrategy: 'xpath' },
  okayBtn:      { selector: "//span[text()='Okay']",                       locateStrategy: 'xpath' },

  notesMenuItem: { selector: "//a[@role='menuitem' and @data-resin-target='boxnotes']", locateStrategy: 'xpath' },
};

module.exports = {
  elements: locators,

  commands: [
    {
      async logout() {
        const elements = this.elements;

        await this.api
          .useXpath()
          .pause(1000)
          .waitForElementVisible(elements.accountMenu.selector, timeout)
          .click(elements.accountMenu.selector)
          .waitForElementVisible(elements.logoutLink.selector, timeout)
          .click(elements.logoutLink.selector);

        return this;
      },

      async createFolder(folderName) {
        const elements   = this.elements;
        const successMsg = `//span[text()='"${folderName}" was created successfully.']`;

        await this.api
          .useXpath()
          .waitForElementVisible(elements.newButton.selector, timeout)
          .click(elements.newButton.selector)
          .waitForElementVisible(elements.folderOption.selector, timeout)
          .click(elements.folderOption.selector)
          .waitForElementVisible(elements.folderNameInput.selector, timeout)
          .sendKeys(elements.folderNameInput.selector, folderName)
          .click(elements.folderSubmitBtn.selector)
          .waitForElementVisible(successMsg, timeout)
          .assert.textEquals(successMsg, `"${folderName}" was created successfully.`)
          .waitForElementNotPresent(successMsg, timeout);

        return this;
      },

      async deleteFolder(folderName) {
        const elements  = this.elements;
        const folderRow = `//a[text()='${folderName}']/ancestor::div[contains(@class,'TableRow-focusBorder')]//input[@name='select-checkbox']`;
        const deleteMsg = "//span[text()='Item successfully moved to trash.']";

        await this.api
          .useXpath()
          .moveToElement(`//a[text()='${folderName}']`, 0, 0)
          .pause(500)
          .waitForElementPresent(folderRow, timeout)
          .click(folderRow)
          .waitForElementVisible(elements.trashBtn.selector, timeout)
          .click(elements.trashBtn.selector)
          .waitForElementVisible(elements.okayBtn.selector, timeout)
          .click(elements.okayBtn.selector)
          .waitForElementVisible(deleteMsg, timeout)
          .assert.textEquals(deleteMsg, 'Item successfully moved to trash.')
          .waitForElementNotPresent(deleteMsg, CONFIG.timeout);

        return this;
      },

      async clickNotesSwitchWindow() {
        const elements = this.elements;

        await this.api.waitForElementPresent(elements.notesMenuItem.selector, timeout);
        await this.api.click('xpath', elements.notesMenuItem.selector);

        await this.api.pause(2000);

        await this.api.windowHandles(function(result) {
          const handles = result.value;
          console.log('All handles:', handles);
          this.globals.originalWindowHandle = handles[0];
          this.switchWindow(handles[1]); 
        }.bind(this.api));

        return this;
      },
    },
  ],
};

