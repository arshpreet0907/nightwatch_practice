const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

class CustomScreenshotOn {
  async command(label = 'screenshot') {
    const uuid = uuidv4();
    const imgFilename = `${uuid}-attachment.png`;
    const jsonFilename = `${uuid}-attachment.json`;

    const dirs = {
      custom: path.resolve(process.cwd(), 'screenshots/custom'),
      allure: path.resolve(process.cwd(), 'allure-results'),
    };

    Object.values(dirs).forEach(dir => fs.mkdirSync(dir, { recursive: true }));

    const customPath = path.join(dirs.custom, `${label}_${Date.now()}.png`.replace(/\s+/g, '_'));
    await new Promise(resolve =>
      this.api.saveScreenshot(customPath, resolve)
    );

    const allureImgPath = path.join(dirs.allure, imgFilename);
    fs.copyFileSync(customPath, allureImgPath);

    const attachmentJson = {
      name: label,
      source: imgFilename,
      type: 'image/png'
    };
    fs.writeFileSync(
      path.join(dirs.allure, jsonFilename),
      JSON.stringify(attachmentJson, null, 2)
    );

    console.log('Screenshot saved at:', customPath);
    console.log('Allure image:', allureImgPath);
    console.log('Allure JSON:', jsonFilename);

    return this;
  }
}

module.exports = CustomScreenshotOn;