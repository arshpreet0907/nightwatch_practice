describe('Unicorn Test', function () {

  let loginPage;
  let welcomePage;
  let detailsPage;
  let verifyDetailsPage;
  
  before(function (browser) {
    loginPage = browser.page.unicorn.loginPage();
    welcomePage = browser.page.unicorn.welcomePage();
    detailsPage = browser.page.unicorn.detailsPage();
    verifyDetailsPage = browser.page.unicorn.verifyDetailsPage();
    browser.window.maximize();
  });
  test('perform login and verify welcome page', function (browser) {
    loginPage
      .navigate()        
      .waitForPage()    
      .login();          
  });

  test('verify logout button is available on welcome page', function (browser) {
    welcomePage
      .takeCustomScreenshot('welcome_page')   
      .handleLogout(false);                   
  });

  test('verify user can create new deal with valid inputs', function (browser) {
    welcomePage.createNew();
  });

  test('verify user can fill deal details form and submit', function (browser) {
    detailsPage.fillForm();
  });
  test('verify all entered details are correctly displayed on details page', function (browser) {
    verifyDetailsPage.verifyDetails();
    
  });

  after(function (browser) {
    welcomePage 
      .handleLogout(true); 
    browser.end();
    // allure generate ./allure-results --clean && allure open
  });

});