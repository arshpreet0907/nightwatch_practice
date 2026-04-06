const path = require('path');
const dayjs = require('dayjs');
const customParseFormat = require('dayjs/plugin/customParseFormat');
dayjs.extend(customParseFormat);

const {testData,DETAIL_CASH_TYPE} = require('./testData');

module.exports = {

  elements: {
    propertyTypeInput:     { selector: "//input[@role='combobox' and @id='disclosureType']",             locateStrategy: 'xpath' },

    transactionTypeInput:  { selector: "(//div[@class='ng-input']/input)[2]",                           locateStrategy: 'xpath' },

    dropdownOptions:       { selector: "//span[@class='ng-option-label']",                              locateStrategy: 'xpath' },

    cashOnly:              { selector: "//label[contains(text(),'Cash Only')]",                         locateStrategy: 'xpath' },
    cashAndFinance:        { selector: "//label[contains(text(),'Cash + Finance')]",                    locateStrategy: 'xpath' },

    closingDateInput:      { selector: "//input[@id='closingDate' and @name='closingDate']",            locateStrategy: 'xpath' },
    disbursementDateInput: { selector: "//input[@id='disbursementDate' and @name='disbursementDate']",  locateStrategy: 'xpath' },

    dealAgentInput:        { selector: "//input[@id='dealAgentName' and @name='dealAgentName']",        locateStrategy: 'xpath' },

    photoInput:            { selector: "//input[@name='file-input' and @id='file-input']",              locateStrategy: 'xpath' },

    submitBtn:             { selector: "//input[@class='btn btn-primary mb-3 submit-btn primary-btn']", locateStrategy: 'xpath' },
    previewBtn:            { selector: "//button[contains(text(),'Preview')]",                          locateStrategy: 'xpath' }
  },

  commands: [
    {
      fillForm() {
        const propertyType=testData.propertyType;
        const transactionType=testData.transactionType;
        const detailCashType=testData.detailCashType;
        const closingDate=testData.closingDate;
        const disbursementDate=testData.disbursementDate;
        const dealAgentName=testData.dealAgentName;
        const photoFileName=testData.photoFileName;

        const minDate = dayjs('12-01-2021', 'MM-DD-YYYY', true);

        const closing = dayjs(closingDate, 'MM-DD-YYYY', true);
        if (!closing.isValid() || closing.isBefore(minDate)) {
          throw new Error(`Invalid closingDate: "${closingDate}". Must be MM-DD-YYYY and on or after 12-01-2021.`);
        }

        const disbursement = dayjs(disbursementDate, 'MM-DD-YYYY', true);
        if (!disbursement.isValid() || disbursement.isBefore(minDate)) {
          throw new Error(`Invalid disbursementDate: "${disbursementDate}". Must be MM-DD-YYYY and on or after 12-01-2021.`);
        }

        if (disbursement.isBefore(closing)) {
          throw new Error(`disbursementDate "${disbursementDate}" must be >= closingDate "${closingDate}".`);
        }

        this.api.pause(1000); 
        this.api.back();
        this.api.forward();
        this
          .waitForElementPresent('@submitBtn')
          .click('@submitBtn')
          .waitForElementPresent('@previewBtn')
          .click('@previewBtn');

        this.api.back();
        this
          .waitForElementPresent('@propertyTypeInput')
          .click('@propertyTypeInput')
          .setValue('@propertyTypeInput', propertyType)
          .waitForElementPresent('@dropdownOptions')
          .click({ selector: `//span[@class='ng-option-label' and text()='${propertyType}']`, locateStrategy: 'xpath' });
        this
          .waitForElementPresent('@transactionTypeInput')
          .click('@transactionTypeInput')
          .setValue('@transactionTypeInput', transactionType)
          .waitForElementPresent('@dropdownOptions')
          .click({ selector: `//span[@class='ng-option-label' and text()='${transactionType}']`, locateStrategy: 'xpath' });

        const cashTypeElement = detailCashType === DETAIL_CASH_TYPE.CASH_ONLY
          ? '@cashOnly'
          : '@cashAndFinance';

        this
          .waitForElementPresent(cashTypeElement)
          .click(cashTypeElement);

        this
          .waitForElementPresent('@closingDateInput')
          .clearValue('@closingDateInput')
          .setValue('@closingDateInput', closingDate);

        this
          .waitForElementPresent('@disbursementDateInput')
          .clearValue('@disbursementDateInput')
          .setValue('@disbursementDateInput', disbursementDate);

        this
          .waitForElementPresent('@dealAgentInput')
          .clearValue('@dealAgentInput')
          .setValue('@dealAgentInput', dealAgentName);

        const photoPath = path.resolve(__dirname, '../../photos', photoFileName);
        this
          .waitForElementPresent('@photoInput')
          .setValue('@photoInput', photoPath)
          .takeCustomScreenshot('photo_uploaded');

        this
          .waitForElementPresent('@submitBtn')
          .click('@submitBtn')
          .waitForElementPresent('@previewBtn')
          .click('@previewBtn');
        
        
        return this;
      }
    }
  ]
};
