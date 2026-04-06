describe('Box Login', function() {
  before(browser => browser.navigateTo('https://app.box.com/login'));

  test('Login to Box', function(browser) {
    browser
      .waitForElementVisible('body')
      .assert.titleContains('Box | Login')
      .waitForElementVisible('input[name=login]')
      .setValue('input[name=login]', `${email}`)
      .click('button[type=submit]')
      .waitForElementVisible('input[name=password]')
      .setValue('input[name=password]', `${password}`)
      .click('button[type=submit]')
      .assert.titleContains('Files | Powered by Box');
  });

  after(browser => browser.end());
});






































































var email="arshpreet0907singh@gmail.com";
var password="#Yashkijay@123";