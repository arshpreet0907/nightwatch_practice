describe('Mar_17_HW_GlobalHooks', () => {
    this.tags=['global_hooks']
    
    // when we have placed a global.js file and set it's path in config file
    // there we can define some global hooks
    // but use of browser is limited for these hooks: only beforeEach and afterEach we can have browser 
    // browser is not available in before and after hooks
  it('Global Hooks', async function (browser) {
        await browser.url("https://the-internet.herokuapp.com/javascript_alerts");
        const title=await browser.getTitle();
        console.log("test method title:",title);
  });
});