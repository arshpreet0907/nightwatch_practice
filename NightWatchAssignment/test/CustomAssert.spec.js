describe('Custom Assertions', function () {

    this.tags=['assert']
    test("Performing custom assertions",function(browser){

        // equals
        browser.assert.customAssertion('hello', 'hello', 'equals', 'strings should match');

        // notEquals
        browser.assert.customAssertion('admin', 'guest', 'notEquals', 'strings should not match');

        // contains
        browser.assert.customAssertion('Welcome Arsh', 'Arsh', 'contains', 'should contain username');

        // startsWith
        browser.assert.customAssertion('https://box.app.com', 'https', 'startsWith', 'URL should be secure');

        // endsWith
        browser.assert.customAssertion('report.html', '.html', 'endsWith', 'report should be html');

        // greaterThan
        browser.assert.customAssertion(10, 5, 'greaterThan', 'a should be greater than b');

        // lessThan
        browser.assert.customAssertion(3, 10, 'lessThan', 'a should be less than b');

    });

});