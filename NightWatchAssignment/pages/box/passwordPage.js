const {password}=require("./config.json");

const  timeout=  10000;

const locators = {
  passwordInput:  { selector: "//input[@id='password-login']",          locateStrategy: 'xpath' },
  passwordSubmit: { selector: "//button[@id='login-submit-password']",  locateStrategy: 'xpath' },
};

module.exports = {
  elements: locators,

  commands: [
    {
      async enterPassword() {
        const elements = this.elements;
        
        const password=Buffer.from(process.env.box_password, 'base64').toString('utf-8');
        
        await this.api
          .useXpath()
          .waitForElementPresent(elements.passwordInput.selector, timeout)
          // .sendKeys(elements.passwordInput.selector, password)
          .sendKeys(elements.passwordInput.selector, password)
          .click(elements.passwordSubmit.selector);

        return this;
      },
    },
  ],
};
