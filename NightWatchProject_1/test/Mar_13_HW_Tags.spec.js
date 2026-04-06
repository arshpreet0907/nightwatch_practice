describe('Search Engines Navigation', function() {
    this.tags= ['search'];
  test('should visit Google and pause for 10 seconds', (browser) => {
    browser
      .navigateTo('https://www.google.com')
      .waitForElementVisible('body', 5000)
      .pause(5000)  
      .end();
  });

  it('should visit Bing and pause for 10 seconds', (browser) => {
    browser
      .navigateTo('https://www.bing.com')
      .waitForElementVisible('body', 5000)
      .pause(5000)   
      .end();
  });
  it('should visit DuckDuckGo and pause for 10 seconds', (browser) => {
    browser
      .navigateTo('https://www.duckduckgo.com')
      .waitForElementVisible('body', 5000)
      .pause(5000)   
      .end();
  });

});

