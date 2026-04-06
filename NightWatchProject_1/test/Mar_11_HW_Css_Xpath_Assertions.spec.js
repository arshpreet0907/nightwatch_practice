describe("use css/xpath, soft/expect assertion", function () {

    before(function (browser) { openApp(browser); });
    after(function (browser) { browser.end(); });
    test("Using css and xpath methods", async function (browser) { 

        fillFormUseCssUseXpath(browser);
        // getAsyncText(browser);
        
        browser.assert.equal(str, "Register", "Heading text is correct");
    });
    test("Using soft and expect assertion", async function (browser) {

        fillFormAssertions(browser);

    });
    
});

    const data = {
        fullName: {
            firstName: "Arshpreet",
            lastName: "Singh"
        },
        Address: "123, Street, City, Country",
        email: "arsh@gmail.com",
        phone: 1234567890,
        gender: "Male",
        hobbies: ["Cricket", "Movies"],
        languages: ["English", "Hindi"],
        Skill: "JavaScript",
        Country: "India",
        dob: {
            year: "1990",
            month: "January",
            day: "1"
        },
        password: "Password@123"
    };

    const url   = "https://demo.automationtesting.in/Register.html";
    const title = "Register";

    const locators = {
        fullName: {
            firstName: "//input[@placeholder='First Name']",
            lastName:  "//input[@placeholder='Last Name']"
        },
        Address:  "//textarea[@ng-model='Adress']",
        email:    "//input[@ng-model='EmailAdress']",
        phone:    "//input[@ng-model='Phone']",
        gender:   (value) => `//input[@value='${value}']`,
        hobbies:  (value) => `//input[@value='${value}']`,
        languageTrigger: "//div[@id='msdd']", 
        languages:(value) => `//multi-select/div[@id='msdd']/following-sibling::div//li/a[contains(text(),'${value}')]`,
        Skill:    "//select[@id='Skills']",
        countryTrigger: "//label[contains(text(),'Select Country')]/following-sibling::div",  
        Country:  (value) => `//ul[@id='select2-country-results']/li[contains(text(),'${value}')]`,
        dob: {
            year:  "//select[@ng-model='yearbox']",
            month: "//select[@ng-model='monthbox']",
            day:   "//select[@ng-model='daybox']"
        },
        password:        "//input[@id='firstpassword']",
        confirmPassword: "//input[@id='secondpassword']"
    };
    
    const labels = [
        { locator: "//label[normalize-space(.)='Full Name*']",     expectedText: "Full Name*"        },
        { locator: "//label[contains(.,'Address')]",       expectedText: "Address"          },
        { locator: "//label[contains(.,'Email address*')]", expectedText: "Email address*"    },
    
        { locator: "//label[contains(.,'Phone')]",         expectedText: "Phone*"            },
        { locator: "//label[contains(.,'Gender')]",        expectedText: "Gender*"           },
        { locator: "//label[contains(.,'Hobbies')]",         expectedText: "Hobbies"            },
        { locator: "//label[contains(.,'Languages')]",     expectedText: "Languages"        },
        { locator: "//label[contains(.,'Skills')]",        expectedText: "Skills"           },
    
        { locator: "//label[contains(.,'Country')]",       expectedText: "Country*"          },
        { locator: "//label[contains(.,'Select Country :')]",       expectedText: "Select Country :"          },
        { locator: "//label[contains(.,'Date Of Birth')]", expectedText: "Date Of Birth"    },
        { locator: "//label[contains(.,'Password')]",      expectedText: "Password"         },
        { locator: "//label[contains(.,'Confirm')]",       expectedText: "Confirm Password" }
    ];

    function openApp(browser) {
        browser
            .navigateTo(url)
            .assert.titleEquals(title);
    }

    function fillFormUseCssUseXpath(browser) {
        browser
            .useXpath()
            .setValue(locators.fullName.firstName, data.fullName.firstName)
            .setValue(locators.fullName.lastName,  data.fullName.lastName)
            .setValue(locators.Address,   data.Address)
            .setValue(locators.email,     data.email)
            .setValue(locators.phone,     data.phone)
            .click(locators.gender(data.gender));

        data.hobbies.forEach((hobby) => {
            browser.click(locators.hobbies(hobby));
        });
        browser.click(locators.languageTrigger);
        data.languages.forEach((lang) => {
            browser.click(locators.languages(lang));
        });
        browser.click(labels[6].locator);

        browser
            .setValue(locators.Skill, data.Skill)
            .click(locators.countryTrigger)
            .click(locators.Country(data.Country))   
            .setValue(locators.dob.year,  data.dob.year)
            .setValue(locators.dob.month, data.dob.month)
            .setValue(locators.dob.day,   data.dob.day)
            .setValue(locators.password,        data.password)
            .setValue(locators.confirmPassword, data.password)
            .useCss();
        

    }

    
    function fillFormAssertions(browser) {
        labels.slice(0, 4).forEach(({ locator, expectedText }) => {
          browser.assert.visible({ selector: locator, locateStrategy: 'xpath' });
          browser.assert.textEquals({ selector: locator, locateStrategy: 'xpath' }, expectedText);
        });

        
        labels.slice(4, 9).forEach(({ locator, expectedText }) => {
            browser.verify.visible({ selector: locator, locateStrategy: 'xpath' });
            browser.verify.textEquals({ selector: locator, locateStrategy: 'xpath' }, expectedText);
        });

        labels.slice(9, 13).forEach(({ locator, expectedText }) => {
            browser.expect.element({ selector: locator, locateStrategy: 'xpath' }).to.be.visible;
            browser.expect.element({ selector: locator, locateStrategy: 'xpath' }).text.to.equal(expectedText);
        });
    }