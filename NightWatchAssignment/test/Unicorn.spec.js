const {unicorn}=require('../pages/unicorn/config.json');
describe('Unicorn Test', function () {

  this.tags = ['unicorn','all'];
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
    browser.execute(function () {
      console.log('Title:', document.title);
      console.log('URL:', window.location.href);
      document.title = 'My Custom Title';       // set new title
    }, []);

    loginPage
      .navigate()        
      .waitForPage()    
      .login();          
  });

  test('verify logout button is available on welcome page', function (browser) {

    let elementText;

    browser.execute(function (selector) {
      const el = document.querySelector(selector);
      if (el) {
        const text = el.innerText;
        el.click();
        return text;                            // result.value
      }
      return 'Element not found';
    }, ["div[class='nav-title']"], function (result) {
      elementText = result.value;               // store inside callback
    });

    browser.perform(function () {
      console.log('Element text was:', elementText);   // print outside execute
    });

    welcomePage
      .takeCustomScreenshot('welcome_page')   
      .handleLogout(false);   
                      
  });

  test('verify user can create new deal with valid inputs', function (browser) {
    browser.execute(function (selector, color) {
      const el = document.querySelector(selector);
      if (el) {
        // actions can be performed
        console.log('Highlighted:', selector, 'with', color);
      }
    }, ["div[class='nav-title']", 'blue']);

    welcomePage.createNew();
  });

  test('verify user can fill deal details form and submit', function (browser) {
    detailsPage.fillForm();

    browser.execute(function (selector, attrName, attrValue) {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attrName, attrValue);
        console.log('Set', attrName, '=', attrValue, 'on', selector);
      }
    }, ["th[colspan='2'] h5", 'data-test-status', 'in-progress']);

  });
  test('verify all entered details are correctly displayed on details page', function (browser) {
    browser.execute(function () {
      const title = document.title;

      const form = document.querySelector("th[colspan='2'] h5");
      const attr = form ? form.getAttribute('data-test-status') : 'element not found';

      console.log('Title set earlier:', title);
      console.log('Attribute set earlier:', attr);

      return { title, attr };                   // return both for callback
    }, [], function (result) {
      console.log('Returned from execute title:', result.value.title);
      console.log('Returned from execute attr:', result.value.attr);
    });

    verifyDetailsPage.verifyDetails();
    
    
  });

  after(function (browser) {
    welcomePage .handleLogout(true); 
    // browser.assert.urlEquals(unicorn.url); // giving problem, since after logout it is not going to home page
        });     
});

// use following after execution of tests to generate and open allure report
      // allure generate ./allure-results --clean && allure open

    // use either of below to run tests in serial mode and keep using same browser session for all tests
      // npm nightwatch --tag all --reuse-browser --workers=1
      // npm nightwatch --tag all --reuse-browser --serial
    // have set these in scripts so can use following for same purpose
      // npm test 
      // npm run test_serial 
    // can also make tests serial by using following in nightwatch.conf.js
      // test_workers: false // use it directly inside exports


    // to set env variables at runtime:
      // set UNICORN_USER=test@test.com&& set UNICORN_PASS=test&& npx nightwatch --tag unicorn
      // in config file in test_settings following is defined inside default:
          // globals: {
            // username: process.env.UNICORN_USER,
            // password: process.env.UNICORN_PASS
          // }, 
      // to use them in page file:
          // browser.globals.username    
          // browser.globals.password 

      // can also convert credentials into base64 and store in env file, while using convert back to usable format

      // executing javascript code using nightwatch:
          // 1) browser.execute(): returns value immediately
              // browser.execute(script, args, callback)
                  // script(): function that runs inside the browser, it can optionally accept parameters, from the args array. Outside variables are not accessible inside this
                  //  args[]: values in this array are mapped positionally to the script function's parameters, Must always be an array [], even if empty
                  // callback(result): result is automatically populated by Nightwatch with the return value from your script. result is populated by what return statement
                      // result object looks like:
                            // {
                            //   status: 0,           // 0 = success, -1 = error
                            //   value: {             // whatever script returned
                            //     name: 'John',
                            //     age: 30
                            //   },
                            //   errorMessage: '',    // filled if script threw an error
                            //   sessionId: 'abc123', // WebDriver session ID
                            //   state: 'success'     // 'success' or 'error'
                            // }
        // 2) browser.executeAsync(): for async JS/Promises
            // Works the same way except the script receives an extra last parameter, 
            // a done callback, which one must call to return the value
            // whatever one pass to done(): result.value
            // Will timeout if done() never called

      // --webdriver.debug:
          // a CLI flag that enables verbose WebDriver protocol logging 
          // it logs every HTTP request/response between Nightwatch and the WebDriver server (ChromeDriver, GeckoDriver, etc.).
          // npx nightwatch --webdriver.debug
          // in config file by using: 
              // debug: true,          // same as --webdriver.debug
            
          // flags
              // WebDriver server verbose logs
                  // npx nightwatch --webdriver.debug

              // Log WebDriver requests to a file
                  // npx nightwatch --webdriver.log_path=./logs

              // Enable verbose Nightwatch internal logs
                  // npx nightwatch --verbose

              // Combine all for maximum logging
                  // npx nightwatch --verbose --webdriver.debug --webdriver.log_path=./logs
  