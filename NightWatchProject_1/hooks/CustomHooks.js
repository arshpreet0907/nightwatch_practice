module.exports = {

    async foo(browser) {
        browser.url('https://www.google.com/');
        await customGetCurrentUrl(browser, 'Before');
    },

    async after(browser) {
        await customGetCurrentUrl(browser, 'After');
    },

    async beforeEach(browser) {
        await customGetCurrentUrl(browser, 'BeforeEach');
    },

    async afterEach(browser) {
        await customGetCurrentUrl(browser, 'AfterEach');
    }

};
async function customGetCurrentUrl(browser,hookName) {
        const currentUrl = await browser.getCurrentUrl();
        console.log(`${hookName}: Current URL is:`, currentUrl);
}