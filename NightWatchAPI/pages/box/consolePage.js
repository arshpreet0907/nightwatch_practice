const timeout = 10000;

const locators = {
  configurationTab: { selector: "//span[text()='Configuration']",            locateStrategy: 'xpath' },
  generateTokenBtn: { selector: "//span[text()='Generate Developer Token']", locateStrategy: 'xpath' },
  devTokenInput:    { selector: "//input[@name='devToken']",                 locateStrategy: 'xpath' },
};

module.exports = {
  elements: locators,

  commands: [
    {
      async copyDevToken(appName) {
        const elements   = this.elements;
        const appCell    = `//div[@class='NameCell-name' and contains(text(),'${appName}')]`;
        let devToken     = '';

        await this.api.navigateTo('https://app.box.com/developers/console');

        await this.api
          .useXpath()
          .waitForElementVisible(appCell, timeout)
          .click(appCell)
          .waitForElementVisible(elements.configurationTab.selector, timeout)
          .click(elements.configurationTab.selector);

        // Try to generate token — skip if button not present
        await this.api.element('xpath', elements.generateTokenBtn.selector, (result) => {
          if (result.status !== -1) {
            this.api.click(elements.generateTokenBtn.selector);
          }
        });

        await this.api
          .waitForElementVisible(elements.devTokenInput.selector, timeout)
          .getValue(elements.devTokenInput.selector, (result) => {
            devToken = result.value;
          });

        return devToken;
      },
    },
  ],
};