const allureReporter = require('nightwatch-allure');
module.exports = {
    noteName: 'Test Note',
    reporter: (results, done) => {
        const reporter = new allureReporter.NightwatchAllureReporter({});
        reporter.write(results, done);
    },
};