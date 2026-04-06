module.exports = {
  elements: {
    completeHeader:    { selector: '[data-test="complete-header"]' },
    completeText:      { selector: '[data-test="complete-text"]' },
    backToProductsBtn: { selector: '[data-test="back-to-products"]' },
  },

  commands: [
    {
      getThankYouMessage() {
        const browser  = this.api;
        const elements = this.elements;

        browser.getText(elements.completeHeader.selector, (headerResult) => {
          browser.getText(elements.completeText.selector, (textResult) => {
            const finalMsg = headerResult.value + textResult.value;
            console.log(`[ThankYouPage] Final message: ${finalMsg}`);
            browser.globals.thankYouMessage = finalMsg;
          });
        });

        return this;
      },

      clickBackToProducts() {
        const browser  = this.api;
        const elements = this.elements;

        browser
          .waitForElementVisible(elements.backToProductsBtn.selector)
          .click(elements.backToProductsBtn.selector);

        return this;
      },
    },
  ],
};
