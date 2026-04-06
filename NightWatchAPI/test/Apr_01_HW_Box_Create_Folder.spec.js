const { title_login, logged_in_title } = require("../pages/box/config.json");
const { Logger } = require('nightwatch');

describe('Box App — Create Folder via API', function () {
  this.tags = ['box', 'all'];

  let loginPage;
  let passwordPage;
  let filesPage;
  let consolePage;
  let devToken = '';
  let folderId  = '';

  const filesLocator = "//ol[@data-testid='item-list-breadcrumb-list']//h1[text()='Files']";
  const APP_NAME     = 'ArshApp';

  before(async function (browser) {
    Logger.info("before: initialising page objects and logging in");

    loginPage    = browser.page.box.loginPage();
    passwordPage = browser.page.box.passwordPage();
    filesPage    = browser.page.box.filesPage();
    consolePage  = browser.page.box.consolePage();

    browser.window.maximize();
    await loginPage.openApp();
    await loginPage.enterEmail();
    await passwordPage.enterPassword();
    await browser.waitForElementPresent(filesLocator, 20000);
    await browser.assert.titleEquals(logged_in_title);
  });

  it('should copy dev token and create a folder via API', async function (browser) {

    // Step 1: Navigate to dev console and copy token
    devToken = await consolePage.copyDevToken(APP_NAME);
    Logger.info("Dev Token: " + devToken);

    // Step 2: Navigate back to Box Files page
    await browser.navigateTo('https://app.box.com/folder/0');
    await browser.waitForElementPresent(filesLocator, 20000);

    // Step 3: Send API request to create folder
    const folderName  = `ArshFolder_${Date.now()}`;
    const folderPayload = {
      name:   folderName,
      parent: { id: "0" }
    };

    await browser.supertest
      .request("https://api.box.com")
      .post("/2.0/folders")
      .set("Content-Type",  "application/json")
      // .set("Accept",        "application/json") // it works without Accept header, Box API returns JSON by default
      .set("Authorization", `Bearer ${devToken}`)
      .send(folderPayload)
      .expect(201)
      .expect("Content-Type", /json/)
      .then(function (response) {
        const body = response._body;
        console.log("Response Body:", body);

        expect(body.id).to.not.be.undefined;
        expect(body.name).to.be.equal(folderName);
        expect(body.parent.id).to.be.equal("0");

        folderId = body.id;

        console.log("Folder ID   : " + body.id);
        console.log("Folder Name : " + body.name);
        console.log("Created At  : " + body.created_at);
        console.log("Parent ID   : " + body.parent.id);
      });
  });

  after(async function (browser) {
    await filesPage.logout();
    browser.assert.titleEquals(title_login);
  });

});