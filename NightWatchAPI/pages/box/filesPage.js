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

    },
  ],
};

