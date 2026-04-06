module.exports = {
  url: 'https://www.saucedemo.com',

  elements: {
    login_logo:           { selector: '.login_logo' },
    usernameInput:        { selector: '#user-name' },
    passwordInput:        { selector: '#password' },
    loginButton:          { selector: '#login-button' },
    credentialsContainer: { selector: '[data-test="login-credentials"]' },
    passwordContainer:    { selector: '[data-test="login-password"]' },
  },

  commands: [
    {
      loginAsStandardUser() {
        const browser  = this.api;
        const elements = this.elements;

        browser.getText(elements.credentialsContainer.selector, (credResult) => {
          const lines    = String(credResult.value).split('\n').map(s => s.trim()).filter(Boolean);
          const username = lines[1]; 
          console.log(`[LoginPage] Using username: ${username}`);

          browser.getText(elements.passwordContainer.selector, (passResult) => {
            const passLines = String(passResult.value).split('\n').map(s => s.trim()).filter(Boolean);
            const password  = passLines[1]; 
            console.log(`[LoginPage] Using password: ${password}`);

            browser
              .clearValue(elements.usernameInput.selector)
              .setValue(elements.usernameInput.selector, username)
              .clearValue(elements.passwordInput.selector)
              .setValue(elements.passwordInput.selector, password)
              .click(elements.loginButton.selector);
          });
        });

        return this;
      }
    },
  ],
};