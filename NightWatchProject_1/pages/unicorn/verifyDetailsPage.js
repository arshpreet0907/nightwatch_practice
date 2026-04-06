const { testData } = require('./testData');

module.exports = {

  elements: {
    dealNumberValue:      { selector: "//th[text()='Deal Number']/following-sibling::td",      locateStrategy: 'xpath' },
    propertyTypeValue:    { selector: "//th[text()='Property Type']/following-sibling::td",    locateStrategy: 'xpath' },
    transactionTypeValue: { selector: "//th[text()='Transaction Type']/following-sibling::td", locateStrategy: 'xpath' },
    cashClosingValue:     { selector: "//th[text()='Cash Closing']/following-sibling::td",     locateStrategy: 'xpath' },

    dealAgentNameValue:   { selector: "//th[text()='Deal Agent Name']/following-sibling::td",  locateStrategy: 'xpath' },

    propertyAddressValue: { selector: "//th[text()='Property Address']/following-sibling::td", locateStrategy: 'xpath' },
    uploadedImg:          { selector: "//th[contains(text(),'Upload Image')]/following-sibling::td//img", locateStrategy: 'xpath' },
    closingDateValue:     { selector: "//th[text()='Deal Closing Date']/following-sibling::td",  locateStrategy: 'xpath' },
    disbursementDateValue:{ selector: "//th[text()='Booking Date']/following-sibling::td",       locateStrategy: 'xpath' }
  },

  commands: [
    {

      verifyDetails() {

        this.takeCustomScreenshot('verify_details_top');

        this
          .assert.textEquals('@dealNumberValue',      testData.dealNumber)
          .assert.textEquals('@propertyTypeValue',    testData.propertyType)
          .assert.textEquals('@transactionTypeValue', testData.transactionType)
          .assert.textEquals('@cashClosingValue',     testData.cashType);

        const formatDate = (mmddyyyy) => {
          const [mm, dd, yyyy] = mmddyyyy.split('-').map(Number);
          const date = new Date(yyyy, mm - 1, dd);
          return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        };

        this
          .assert.textEquals('@closingDateValue',      formatDate(testData.closingDate))
          .assert.textEquals('@disbursementDateValue', formatDate(testData.disbursementDate));

        this
          .assert.textEquals('@dealAgentNameValue',   testData.dealAgentName);

        this
          .assert.textEquals('@propertyAddressValue', testData.address);

        this.assert.elementPresent('@uploadedImg');

        this.api.execute(function() { window.scrollBy(0, 475); }, []);
        this.takeCustomScreenshot('verify_details_mid');

        this.api.execute(function() { window.scrollBy(0, 475); }, []);
        this.takeCustomScreenshot('verify_details_bottom');

        return this;
      }
    }
  ]
};