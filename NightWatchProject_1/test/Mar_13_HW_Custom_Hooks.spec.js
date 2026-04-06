const hooks = require('../hooks/CustomHooks');

describe("Custom Hooks Test Suite", function () {

    this.tags=['custom_hooks']

    before(hooks.foo);
    after(hooks.after);
    beforeEach(hooks.beforeEach);
    afterEach(hooks.afterEach);

    test("custom hooks test",async function (browser) {
        browser.url('https://the-internet.herokuapp.com/javascript_alerts');
        const title=await browser.getTitle();
        console.log("test method title:",title);
    });
});