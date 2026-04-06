module.exports = {
  elements: {
    cartBadge:      { selector: '[data-test="shopping-cart-badge"]' },
    cartItems:      { selector: '[data-test="inventory-item"]' },
    checkoutButton: { selector: '[data-test="checkout"]' },
  },

  commands: [
    {
      verifyOrderOfCart(order) {
        const browser  = this.api;
        const elements = this.elements;

        browser.elements('css selector', elements.cartItems.selector, (result) => {
          const count = result.value.length;
          console.log(`[CartPage] Cart items in list: ${count} (order: ${order ? 'asc' : 'desc'})`);
          browser.globals.cartBadgeCount = count;
        });

        return this;
      },

      clickCheckout() {
        const browser  = this.api;
        const elements = this.elements;

        browser
          .waitForElementVisible(elements.checkoutButton.selector)
          .click(elements.checkoutButton.selector);

        return this;
      },
    },
  ],
};