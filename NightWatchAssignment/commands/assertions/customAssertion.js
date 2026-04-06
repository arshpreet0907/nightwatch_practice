exports.assertion = function (actual, expected, operator, message) {

  this.message = message || `assert ${operator}: expected "${expected}" but got "${actual}"`;

  this.expected = expected;

  this.value = function (result) {
    return result;
  };

  this.pass = function (value) {
    switch (operator) {
      case 'equals':
        return value === expected;

      case 'notEquals':
        return value !== expected;

      case 'contains':
        return String(value).includes(String(expected));

      case 'startsWith':
        return String(value).startsWith(String(expected));

      case 'endsWith':
        return String(value).endsWith(String(expected));

      case 'greaterThan':
        return Number(value) > Number(expected);

      case 'lessThan':
        return Number(value) < Number(expected);

      default:
        throw new Error(`unknown operator: ${operator}.`);
    }
  };

  this.command = function (callback) {
    callback(actual);   
    return this;
  };

};
`
for defining a custom assert we need to have exports.assertion
    we have 3 inbuilt functions that are auto called by nightwatch
        1. this.command: this function implicitly receives a callback function which we need to call to ge to next part and also provide one argument.
        2. this.value: this also receives a parameter implicitly which is filled with same thing we provided in callback as parameter, we need to return value to get to next part.
        3. this.pass: this also receives a parameter implicitly which is filled with same value we returned from value, we need to return truthy or falsy values in order to decide assertion pass or fail.
        
        now, 
            command is to get actual data from browser, here browser is available as this.client
            value is to extract or refine data to assert from raw data extracted from browser and pass to next step
            pass is to perform assertions on refined data with some expected value or any other operation.
    in value and pass functions browser is not available.
    in assert function we can have any number of parameters, there is no restriction
        the arguments passed are available inside these functions using closures
    while we need to define two implicit variables for nightwatch to use:
        this.expected
        this.message
            actual parameter names do not matter but need to provide values to these 
            while using normal parameter names inside functions
            we need not to print message anywhere, this.message will be printed automatically by nightwatch when assertion fontVariantLigatures: 

    when assertion fails night watch has 3 values:
        this.expected
        this.message
        argument provided to pass function (returned from value function) as actual

`