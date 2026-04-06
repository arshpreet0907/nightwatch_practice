describe("Suite", function() {

    before(function(browser) { })      // browser available
    after(function(browser) { })       // browser available
    beforeEach(function(browser) { })  // browser available
    afterEach(function(browser) { })   // browser available

    test("my test", function(browser) { }) // browser available

    // browser does not exist here at describe level
    // in arrow function, browser parameter won't work properly
});
// cannot have multiple before or after hooks in the same describe block
// can use nested describe blocks to have multiple before or after hooks
