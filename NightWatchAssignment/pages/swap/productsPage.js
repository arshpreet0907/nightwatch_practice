module.exports = {
  elements: {
    addToCartButtons: { selector: "//button[text()='Add to cart']", locateStrategy: 'xpath' },
    sortDropdown:     { selector: '[data-test="product-sort-container"]' },
    cartBadge:        { selector: '[data-test="shopping-cart-badge"]' },
    burgerMenuButton:     { selector: '#react-burger-menu-btn' },
    logoutLink:           { selector: '#logout_sidebar_link' },
  },

  commands: [
    {
      verifyAddToCartButtons() {
        const browser  = this.api;
        const elements = this.elements;

        browser.elements(
          elements.addToCartButtons.locateStrategy,
          elements.addToCartButtons.selector,
          (result) => {
            const count = result.value.length;
            console.log(`[ProductsPage] 'Add to cart' buttons found: ${count}`);
            browser.assert.ok(count >= 1, `Expected at least 1 'Add to cart' button, found: ${count}`);
            browser.globals.addToCartCount = count;
          }
        );

        return this;
      },

      addToCartAll(order = true) {
        const browser   = this.api;
        const elements  = this.elements;
        const sortText  = order ? 'Price (low to high)' : 'Price (high to low)';
        const selector  = elements.sortDropdown.selector;

        browser
          .waitForElementVisible(selector)
          .execute(
            function (sel, text) {
              const select  = document.querySelector(sel);
              const options = Array.from(select.options);
              const match   = options.find(o => o.text.trim() === text);
              if (match) {
                select.value = match.value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
              }
            },
            [selector, sortText]
          );

        browser.elements(
          elements.addToCartButtons.locateStrategy,
          elements.addToCartButtons.selector,
          (result) => {
            console.log(`[ProductsPage] Clicking ${result.value.length} buttons (sort: ${sortText})`);
            result.value.forEach((btn) => {
              browser.elementIdClick(btn[Object.keys(btn)[0]]);
            });
          }
        );

        return this;
      },

      clickCart() {
        const browser  = this.api;
        const elements = this.elements;

        browser
          .waitForElementVisible(elements.cartBadge.selector)
          .click(elements.cartBadge.selector);

        return this;
      },

      logout() {
        const browser  = this.api;
        const elements = this.elements;

        browser
          .waitForElementVisible(elements.burgerMenuButton.selector)
          .click(elements.burgerMenuButton.selector)
          .waitForElementVisible(elements.logoutLink.selector)
          .click(elements.logoutLink.selector);

        return this;
      },
      
    },
  ],
};