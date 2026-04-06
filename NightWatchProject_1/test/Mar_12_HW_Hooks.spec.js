describe("Hooks Demonstration Suite", function () {
  before(function (browser,done) {
    console.log("Suite setup runs once before everything");
    // done();
  });
  after(function (browser) {
    console.log("Suite teardown runs once after everything");
  });
  beforeEach(function (browser) {
    console.log("Test setup runs before every single test");
    browser.url("https://example.com");
  });

  afterEach(function (browser) {
    console.log("Test teardown runs after every single test");
    browser.end();
  });


  beforeEach(function (browser) {
    console.log("Second beforeEach stacks with the first one, runs after it");
    browser.window.maximize();
  });

  afterEach(function (browser) {
    console.log("Second afterEach: also stacks, runs after the first afterEach");
  });


  before("Open browser session and seed DB", function (browser) {
    console.log("Named before: label shows up in test reports");
  });

  beforeEach("Navigate to base URL", function (browser) {
    console.log("Named beforeEach: descriptive label for each pre-test step");
    browser.url("https://example.com");
  });

  afterEach("Clear localStorage after each test", function (browser) {
    console.log("Named afterEach: clean up after each test ");
    browser.execute("localStorage.clear()");
  });

  after("Close ", function (browser) {
    console.log("Named after suite-level teardown");
  });
  it("Test A outer level", function (browser) {
    browser.assert.titleContains("Example");
  });

  it("Test B outer level", function (browser) {
    browser.assert.urlContains("example.com");
  });

  
});