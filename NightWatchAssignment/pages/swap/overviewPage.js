module.exports = {
  elements: {
    itemNames:        { selector: "//div[@class='inventory_item_name']",                                          locateStrategy: 'xpath' },
    itemDescriptions: { selector: "//div[@class='inventory_item_desc']",                                          locateStrategy: 'xpath' },
    itemPrices:       { selector: "//div[@class='inventory_item_price']",                                         locateStrategy: 'xpath' },
    paymentInfo:      { selector: '[data-test="payment-info-value"]' },
    shippingInfo:     { selector: '[data-test="shipping-info-value"]' },
    subtotalLabel:    { selector: '[data-test="subtotal-label"]' },
    taxLabel:         { selector: '[data-test="tax-label"]' },
    totalLabel:       { selector: '[data-test="total-label"]' },
    finishButton:     { selector: '[data-test="finish"]' },
  },

  commands: [
    {
      finishPurchase() {
        const browser  = this.api;
        const elements = this.elements;

        browser.elements('xpath', elements.itemNames.selector, (namesResult) => {
          browser.elements('xpath', elements.itemDescriptions.selector, (descsResult) => {
            browser.elements('xpath', elements.itemPrices.selector, (pricesResult) => {

              const names  = namesResult.value;
              const descs  = descsResult.value;
              const prices = pricesResult.value;

              browser.assert.ok(
                names.length === descs.length && names.length === prices.length,
                `Cart item name/description/price count mismatch — names:${names.length} descs:${descs.length} prices:${prices.length}`
              );

              const itemcount = browser.globals.addToCartCount;
              browser.assert.ok(
                names.length === itemcount,
                `Cart item count mismatch — expected:${itemcount} got:${names.length}`
              );

              names.forEach((_, i) => {
                browser.elementIdText(names[i][Object.keys(names[i])[0]],  (n) => {
                  browser.elementIdText(descs[i][Object.keys(descs[i])[0]], (d) => {
                    browser.elementIdText(prices[i][Object.keys(prices[i])[0]], (p) => {
                      console.log(`Item ${i + 1}:`);
                      console.log(`  name:        ${n.value}`);
                      console.log(`  description: ${d.value}`);
                      console.log(`  price:       ${p.value}`);
                    });
                  });
                });
              });
            });
          });
        });

        browser.getText(elements.paymentInfo.selector,   (r) => console.log(`Payment Information:\n  ${r.value}`));
        browser.getText(elements.shippingInfo.selector,  (r) => console.log(`Shipping Information:\n  ${r.value}`));
        browser.getText(elements.subtotalLabel.selector, (r) => console.log(`Price Total:\n  subtotal: ${r.value}`));
        browser.getText(elements.taxLabel.selector,      (r) => console.log(`  tax:      ${r.value}`));
        browser.getText(elements.totalLabel.selector,    (r) => console.log(`  final:    ${r.value}`));

        browser
          .waitForElementVisible(elements.finishButton.selector)
          .click(elements.finishButton.selector);

        return this;
      },
    },
  ],
};
