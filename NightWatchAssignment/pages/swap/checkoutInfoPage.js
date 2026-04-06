module.exports = {
  elements: {
    firstNameInput:  { selector: '[data-test="firstName"]' },
    lastNameInput:   { selector: '[data-test="lastName"]' },
    postalCodeInput: { selector: '[data-test="postalCode"]' },
    continueButton:  { selector: '[data-test="continue"]' },
  },

  commands: [
    {
      fillCheckoutInformation(firstName = 'Arsh', lastName = 'Singh', postalCode = '123456') {
        const browser  = this.api;
        const elements = this.elements;

        browser
          .waitForElementVisible(elements.firstNameInput.selector)
          .setValue(elements.firstNameInput.selector, firstName)
          .setValue(elements.lastNameInput.selector, lastName)
          .setValue(elements.postalCodeInput.selector, postalCode)
          .click(elements.continueButton.selector);

        return this;
      },
    },
  ],
};
