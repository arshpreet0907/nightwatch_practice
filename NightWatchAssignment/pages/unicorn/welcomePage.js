const config = require('./config.json');
const { testData,TRANSACTION_TYPE,CASH_TYPE } = require('./testData');

module.exports = {
  url: config.unicorn.loggedin_url,

  elements: {

    userAvatar:    { selector: "//span[text()='R J']",                                      locateStrategy: 'xpath' },
    logoutBtn:     { selector: "//div[@class='logout-text' and contains(text(),'Logout')]", locateStrategy: 'xpath' },

    addressInput:  { selector: "//input[@id='address' and @placeholder='Enter Address']",       locateStrategy: 'xpath' },
    dealNumInput:  { selector: "//input[@id='fileNumber' and @placeholder='Enter Deal Number']", locateStrategy: 'xpath' },
    createNewBtn:  { selector: "//button[text()='CREATE NEW' and @type='submit']",               locateStrategy: 'xpath' },

    dealPurchase:  { selector: "//label[contains(text(),'Purchase')]", locateStrategy: 'xpath' },
    dealSale:      { selector: "//label[contains(text(),'Sale')]",     locateStrategy: 'xpath' },
    dealRent:      { selector: "//label[contains(text(),'Rent')]",     locateStrategy: 'xpath' },

    dealCash:      { selector: "//label[contains(text(),'Cash')]",     locateStrategy: 'xpath' },
    dealFinance:   { selector: "//label[contains(text(),'Finance')]",  locateStrategy: 'xpath' }
  },

  commands: [
    {
      
      handleLogout(logout) {
        this
          .waitForElementPresent('@userAvatar')
          .click('@userAvatar')
          .waitForElementVisible('@logoutBtn');

        if (logout) {
          this
            .click('@logoutBtn')
            .api.back();
          console.log('Logged out successfully');
        } else {
          this
            .assert.visible('@logoutBtn')
            .click('@userAvatar');
          console.log('Logout btn is available and clickable');
        }

        return this;
      },

      createNew() {
        const address=testData.address;   
        const dealNum=testData.dealNumber;     
        const dealType=testData.dealType;       
        const cashType=testData.cashType;
        

        this
          .waitForElementPresent('@addressInput')
          .setValue('@addressInput', address)
          .waitForElementPresent('@dealNumInput')
          .setValue('@dealNumInput', dealNum);

        const dealTypeMap = {
          [TRANSACTION_TYPE.PURCHASE]: '@dealPurchase',
          [TRANSACTION_TYPE.SALE]:     '@dealSale',
          [TRANSACTION_TYPE.RENT]:     '@dealRent'
        };
        this
          .waitForElementPresent(dealTypeMap[dealType])
          .click(dealTypeMap[dealType]);

        const cashTypeMap = {
          [CASH_TYPE.CASH]:    '@dealCash',
          [CASH_TYPE.FINANCE]: '@dealFinance'
        };
        this
          .waitForElementPresent(cashTypeMap[cashType])
          .click(cashTypeMap[cashType]);

        this
          .waitForElementPresent('@createNewBtn')
          .click('@createNewBtn');

        return this;
      }
    }
  ]
};