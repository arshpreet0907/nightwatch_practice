exports.command = function(selector, x, y) {
  this
    .waitForElementVisible(selector)  
    .click(selector)
    .perform(function() {
      console.log('Selector used:', selector); 
    });

  return this;
}