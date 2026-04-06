const { by } = require('nightwatch');

// assertions in nightwatch, assert, verify, expect
// https://claude.ai/share/24c8c1e3-f54b-4b83-872b-f9ea5dd18f53
describe("Find method", function () {

    test("using find method to get web element", async function (browser) {

       const element = await browser.element
        .find(by.xpath('//your/xpath'))
        ;
        const ele = await by.xpath('//your/xpath');

        // 8 by methods: id, name, className, css, linkText, partialLinkText, tagName, xpath

        // we can also give use by methods to pass locator in normal methods like waitforelementvisible, click, etc. instead of using xpath or css selector directly in those methods
    });
    test("using tags", async function (browser) {
    

    });
});