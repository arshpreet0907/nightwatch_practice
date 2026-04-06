const path = require('path');
const fs = require('fs');
const allure = require('allure-js-commons'); 

class CustomScreenshotOn {
  async command(label = 'screenshot') {
    const filename = `${label}_${Date.now()}.png`.replace(/\s+/g, '_');
    const dir = path.resolve(process.cwd(), 'screenshots/custom');
    const filepath = path.join(dir, filename);

    fs.mkdirSync(dir, { recursive: true });

    await new Promise(resolve =>
      this.api.saveScreenshot(filepath, resolve)
    );

    console.log('File exists:', fs.existsSync(filepath));

    try {
      const imgBuffer = fs.readFileSync(filepath);
      allure.createAttachment(label, imgBuffer, 'image/png');
      console.log('Attachment created successfully');
    } catch (e) {
      console.warn(`Allure attachment failed for "${label}": ${e.message}`);
      console.warn(e.stack);
    }

    return this;
  }
}

module.exports = CustomScreenshotOn;