const   timeout=  10000;
const  longTimeout= 15000;

const locators = {
  serviceIframe:      { selector: "//iframe[@id='service_iframe']",                                                              locateStrategy: 'xpath' },
  createNoteBtn:      { selector: "//button[@data-testid='create-note-button']",                                                 locateStrategy: 'xpath' },
  noteTitleInput:     { selector: "//input[@class='title-editor']", locateStrategy: 'xpath' },
  // noteTitleInput:     { selector: "//div[@data-testid='notes-title-input' or contains(@class,'note-title') or @aria-label='Note title']", locateStrategy: 'xpath' },
  inboxBtn:           { selector: "//button[@aria-label='Inbox' and @data-testid='left-side-bar-inbox-button']",                 locateStrategy: 'xpath' },
  moreOptionsBtn:     { selector: "//button[@aria-label='Show more options']",                                                   locateStrategy: 'xpath' },
  deleteNoteOption:   { selector: "//div[contains(.,'Delete this note') and @title='Delete this note']",                        locateStrategy: 'xpath' },
  deleteNotification: { selector: "//div[contains(.,'Item successfully moved to trash.') and @data-testid='notification']",     locateStrategy: 'xpath' },
};

module.exports = {
  elements: locators,

  commands: [
    {
      async createNote(noteName) {
        const elements = this.elements;

        // Reset to top
        await this.api.frame(null);
        await this.api.pause(1000);

        // Wait for iframe
        await this.api.waitForElementPresent(elements.serviceIframe.selector, 20000);
        await this.api.pause(2000);

        await this.api.frame(0);

        await this.api.waitForElementPresent(elements.createNoteBtn.selector, timeout);
        await this.api.click('xpath', elements.createNoteBtn.selector);

        await this.api.waitForElementPresent(elements.noteTitleInput.selector, timeout);
        await this.api.click('xpath', elements.noteTitleInput.selector);
        
        await this.api.keys([this.api.Keys.CONTROL, 'a']);
        await this.api.keys(this.api.Keys.DELETE);
        await this.api.setValue('xpath', elements.noteTitleInput.selector,noteName);

        return this;
      },

      async deleteNote() {
        const elements = this.elements;

        await this.api.waitForElementPresent(elements.moreOptionsBtn.selector, timeout);
        await this.api.pause(2000);
        await this.api.click('xpath', elements.moreOptionsBtn.selector);

        await this.api.waitForElementPresent(elements.deleteNoteOption.selector, timeout);
        await this.api.click('xpath', elements.deleteNoteOption.selector);

        await this.api.waitForElementPresent(elements.deleteNotification.selector, timeout);
        await this.api.waitForElementNotPresent(elements.deleteNotification.selector, timeout);

        await this.api.closeWindow();
        await this.api.switchToWindow(this.api.globals.originalWindowHandle);

        return this;
      },
    },
  ],
};
