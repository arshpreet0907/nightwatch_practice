const allureReporter = require('nightwatch-allure');
module.exports = {
    waitForConditionTimeout: 10000,
    noteName: 'Test Note',
    folderName: 'Test Folder',
    reporter: (results, done) => {
        const reporter = new allureReporter.NightwatchAllureReporter({});
        reporter.write(results, done);
    },
    before(done) {
        console.log('Global before');
        done();
    },

    after(done) {
        console.log('Global after');
        done();
    },
};