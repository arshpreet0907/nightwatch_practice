const {email,box_url,title_login}=require("./config.json");

const  timeout=  10000;

const locators = {
  emailInput: { selector: "//input[@id='login-email']",            locateStrategy: 'xpath' },
  submitBtn:  { selector: "//button[@id='login-submit']",          locateStrategy: 'xpath' },
};

module.exports = {
  url: box_url,

  elements: locators,

  commands: [
    {
      async openApp() {
        await this.api
          .navigateTo(box_url)
          .verify.titleEquals(title_login);

        return this;
      },

      async enterEmail() {
        const elements = this.elements;

        const email=Buffer.from(process.env.box_user, 'base64').toString('utf-8');

        await this.api
          .useXpath()
          .waitForElementPresent(elements.emailInput.selector, timeout)
          
          // .sendKeys(elements.emailInput.selector, email) // using config file
          .sendKeys(elements.emailInput.selector, email) // using env file
          .click(elements.submitBtn.selector);

        return this;
      },
    },
  ],
};
