// claude
// https://claude.ai/share/cce52076-c36b-444e-ad1e-8deaf20071b9
describe("async await usage, tags, hooks", function () {

    this.tags = ['async_await_test', 'mar_12_tests']; // tags can be added at describe level, it will be applicable for all tests in that describe block
    before(function(){
        console.log("This is before hook, runs once before all tests in describe block");
    });
    before(function(){
        console.log("This is before hook 2, runs once before all tests in describe block");
    });
    test("using async await", function (browser) { // here async is compulsory when await is directly used here

        browser.url("https://demo.automationtesting.in/Register.html");
        getAsyncText(browser);
        browser.end();

   });

    test("using tags", async function (browser) {
        browser.url("https://demo.automationtesting.in/Register.html");
        // can define tags at describe level, will run or skip only those tags
            // tags: ['smoke', 'login'] or this.tags= ['smoke', 'regression']
        // can define tags at test level
            // test("test_name",{tags:['tag1','tag2']},function(browser){});
        // can also define tags during export.modules
            // module.exports = {
            // '@tags': ['smoke', 'login'],

        // using commands to run:
        // Use Case         CommandRun 
        // one tag          --tag smokeRun 
        // multiple tags    --tag smoke --tag p1
        // Skip a tag       --skiptags wipSkip 
        // multiple tags    --skiptags wip,broken
        // Set in config    filter: 'smoke' 
        
        // by default tags at describe level run in parallel
        // to run sequentially we can provide --workers=1 in command

        browser.end();
   });

  
   test("using hooks", async function (browser) {
    // we have 4 types of hooks in nightwatch, before, after, beforeEach, afterEach
    // before and after hooks run once for the entire describe block, beforeEach and afterEach run for each test in the describe block
    // we can have multiple before or after hooks in the same describe block, but they will override the previous one
    // we can also have nested describe blocks to have multiple before or after hooks: hooks work in nested describe blocks and execute from outer to inner
    // giving names to hooks can give problem
   });
});
    async function getAsyncText(browser){
        // const str=await browser.useXpath().getText("//h2[.='Register']");
        // async and await are not used with getText() here, str will store promise, similarly whenever we are storing browser values in variable we need async await to be used.

        const str=await browser.element.find({selector: "//h2[.='Register']",locateStrategy:'xpath'}).getText();
        // Since capturing the return value to use in your code, await is mandatory here. Without it str will be a Promise object, not the actual text string.

        await browser.assert.equal(str, "Register", "Heading text is correct");
        // Storing result in a variable: always await
        // Using result in if/else: always await
        // Using result in assert.equal: always await
        // Just performing an action with no return value needed: queue handles it
    }
    