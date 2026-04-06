const path = require('path');
const fs = require('fs');

class ScreenshotOn {

  async command(pass=true,label = 'screenshot') {

    if (pass) {
      console.log('Pass status is not failure. No screenshot taken.');
      return this.api;
    }
    const filename = `${label}_${Date.now()}.png`.replace(/\s+/g, '_');
    const dir = path.resolve(process.cwd(), 'screenshots/failures');

    fs.mkdirSync(dir, { recursive: true });

    await new Promise(resolve =>
      this.api.saveScreenshot(path.join(dir, filename), resolve)
    );

    console.log(`Screenshot saved: screenshots/failures/${filename}`);
    return this.api;
  }
}

module.exports = ScreenshotOn;