const {title_login,logged_in_title}=require("../pages/box/config.json");
const { Logger } = require('nightwatch');
describe('Box App — Create Delete Note', function () {

  this.tags = ['box','all'];

  let loginPage;
  let passwordPage;
  let filesPage;
  let notesPage;

  const filesLocator="//ol[@data-testid='item-list-breadcrumb-list']//h1[text()='Files']";

  before(async function (browser) {
    Logger.info("before info inside box test");
    Logger.warn("before warn inside box test");
    try{
      Logger.error("before error inside box test");
    }
    catch(error){
      console.log(error)
    }
    loginPage    = browser.page.box.loginPage();
    passwordPage = browser.page.box.passwordPage();
    filesPage    = browser.page.box.filesPage();
    notesPage    = browser.page.box.notesPage();

    browser.window.maximize();

    await loginPage.openApp();
    await loginPage.enterEmail();
    await passwordPage.enterPassword();

    await browser.waitForElementPresent(filesLocator, 20000);
    await browser.assert.titleEquals(logged_in_title);

  });

  it('should create and delete a note', async function (browser) {
    const noteName = browser.globals.noteName || 'Test Note';

    await filesPage.clickNotesSwitchWindow();
    await browser.getCurrentUrl(function(result) {
      browser.assert.ok(result.value.includes('notes'), 'URL should contain "notes"');
    });
    await notesPage.createNote(noteName);
    await notesPage.deleteNote();
  });

  after(async function (browser) {
    let pageState;

    await browser.executeAsync(function (key, label, done) {
      setTimeout(function () {
        localStorage.setItem(key,"arsh123");
        const token = localStorage.getItem(key);
        // done();  // compulsory to call at least one done
        done({    // used to return results.
          label: label,
          token: token,
          url: window.location.href,
          title: document.title
        });
      }, 500);
    }, ['auth_token', 'logout-check'], function (result) {
      pageState = result.value;    
    });

    browser.perform(function () { // this is important normal print won't work. this make a sync queue
      console.log('Label:', pageState.label);
      console.log('Token:', pageState.token);
      console.log('URL:', pageState.url);
      console.log('Title:', pageState.title);
    });

    await filesPage.logout();
    browser.assert.titleEquals(title_login);
  });
  // it("should create and delete folder",async function (browser) {
    
  // });
});