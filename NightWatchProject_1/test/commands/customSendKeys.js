exports.command = async function customSendKeys(selector, value) {
  await this 
    .waitForElementVisible(selector)
    .moveToElement(selector, 0, 0)     
    .sendKeys(selector,value)
    .perform(function() {
      console.log('Selector used:', selector); 
    });

  return this;
}
