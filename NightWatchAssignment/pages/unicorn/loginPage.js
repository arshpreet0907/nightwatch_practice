const config = require('./config.json');

module.exports = {
  url: config.unicorn.url,

  elements: {
    usernameInput: { selector: '#inputUserName' },
    passwordInput: { selector: '#inputPassword' },
    signInButton:  { selector: '//button[@type="submit" and contains(text(),"SIGN IN")]', locateStrategy: 'xpath' }
  },

  commands: [
    {
      waitForPage() {
        return this
          .waitForElementVisible('body')
          .assert.titleContains(config.unicorn.loggedin_title);
      },
      login() {
        return this
          .waitForElementPresent('@usernameInput')
          // .setValue('@usernameInput', config.unicorn.user) // using config file
          .setValue('@usernameInput', browser.globals.username) // using env and pass credentials at runtime
          .waitForElementPresent('@passwordInput')
          // .setValue('@passwordInput', config.unicorn.password)
          .setValue('@passwordInput', browser.globals.password)
          .waitForElementPresent('@signInButton')
          .click('@signInButton')
          .waitForElementNotPresent('@signInButton')
          .waitForElementVisible('body')
          .assert.urlContains(config.unicorn.loggedin_url);
      }
    }
  ]
};