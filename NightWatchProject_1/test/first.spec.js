describe("",()=>{
    test("first test",()=>{
        // this will automatically open given browser
        this.desiredCapabilities = {
            browserName: 'firefox'
        };
        browser
        .navigateTo('https://demo.automationtesting.in/Register.html')
        .assert.titleContains('Register')
        .pause(2000);
 
        browser
            .waitForElementVisible("textarea[ng-model='Adress']")
            .sendKeys("textarea[ng-model='Adress']","Arsh 123 Main St, Anytown, USA")
            .pause(2000)
            .end();
 
        console.log("This is a test");
    });
    test("second test",()=>{
        console.log("This is a second test");
    });
    test("third test",()=>{
        console.log("This is a third test");
    });
 
    test("fourth test",()=>{
 
        console.log("This is a fourth test");
    });
});