module.exports = {
    waitForConditionTimeout: 10000,

    before: async function (browser) {
        console.log('Global before with browser');
        // browser.url("https://www.google.com/")
    },

    beforeEach: async function (browser,done) {
        console.log("Global before each with browser")
        browser.url("https://www.google.com/");
        const title=await browser.getTitle();
        console.log('typeof:',typeof await browser)
        console.log('Page title is:', title); // understand what this title is?
        done();
    },

    afterEach: async function (browser) {
        console.log("Global after each with browser");
        const currentUrl = await browser.getCurrentUrl();
        console.log('Current URL is:', currentUrl); 
    },
    after: async function (browser) {
        console.log('Global after with browser');
        // browser.end();
    },
    
};