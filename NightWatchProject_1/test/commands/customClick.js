exports.command = function(selector, x, y) {
  this
    .waitForElementVisible(selector)   
    .moveToElement(selector, x, y)  
    .click(selector)
    .perform(function() {
      console.log('Selector used:', selector); 
    });

  return this;
}