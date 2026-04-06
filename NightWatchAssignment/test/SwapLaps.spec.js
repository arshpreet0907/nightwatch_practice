const logger = require('../logger/winstonLogger');
describe('Sauce Demo', function () {

  this.tags = ['swap','all'];
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutInfoPage;
  let overviewPage;
  let thankYouPage;
  
    before(browser => {
      browser.window.maximize();
    });

  it('should login successfully as standard_user', function (browser) {

    logger.info('Test started');
    browser.takeCustomScreenshot('initial_page');

    loginPage = browser.page.swap.loginPage(); 
    loginPage.navigate();
    logger.debug('Test debug log');
    logger.warn('Test warn log');

    loginPage.loginAsStandardUser();

    browser.assert.urlContains('/inventory.html');
    browser.assert.titleContains('Swag Labs');
    try{
      logger.error('Test ended error log');
    }
    catch(error){
      console.log(error)
    }
  });

 const order=true; 
  it('should verify add to cart buttons and add all items to cart', function (browser) {

    browser.globals.addToCartCount = 0;
    productsPage = browser.page.swap.productsPage();
 
    productsPage.verifyAddToCartButtons();
    productsPage.addToCartAll(order);
    productsPage.clickCart();
  });
 
  it('should verify cart count matches product count and proceed to checkout', function (browser) {
    browser.globals.cartBadgeCount = 0;
    cartPage = browser.page.swap.cartPage();
 
    cartPage.verifyOrderOfCart(order);
 
    browser.perform(() => {
      const productCount = browser.globals.addToCartCount;
      const cartCount    = browser.globals.cartBadgeCount;
 
      browser.assert.strictEqual(
        productCount,
        cartCount,
        `Number of products (${productCount}) is not equal to number of items in cart (${cartCount})`
      );
    });
 
    cartPage.clickCheckout();
  });
 
  it('should fill checkout information and continue', function (browser) {
    checkoutInfoPage = browser.page.swap.checkoutInfoPage();
    checkoutInfoPage.fillCheckoutInformation('Arsh', 'Singh', '123456');
 
    browser.assert.urlContains('/checkout-step-two.html');
  });

  it('should verify order summary and finish purchase', function (browser) {
    overviewPage = browser.page.swap.overviewPage();
 
    overviewPage.finishPurchase();
 
    browser.assert.urlContains('/checkout-complete.html');
  });
  it('should verify thank you message and go back to products', function (browser) {
    thankYouPage = browser.page.swap.thankYouPage();
    const expectedMsg  = 'Thank you for your order!Your order has been dispatched, and will arrive just as fast as the pony can get there!';
 
    thankYouPage.getThankYouMessage();
 
    browser.perform(() => {
      const finalMsg = browser.globals.thankYouMessage;
 
      browser.assert.ok(
        finalMsg && finalMsg.length > 0,
        'Thank you message is empty'
      );
 
      browser.assert.strictEqual(
        finalMsg,
        expectedMsg,
        'Thank you message is not properly shown'
      );
    });
 
    thankYouPage.clickBackToProducts();
 
    browser.assert.urlContains('/inventory.html');
  });
  after(browser => {
    productsPage.logout();
    browser.waitForElementPresent(loginPage.elements.login_logo.selector);
  });
});