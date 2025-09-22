// electron/services/screenshotService.js
const screenshot = require("screenshot-desktop");
const fs = require("fs");
const path = require("path");
const { app } = require("electron");

const screenshotsDir = path.join(app.getPath("userData"), "screenshots");

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function takeScreenshot() {
  const fileName = `screenshot-${Date.now()}.png`;
  const filePath = path.join(screenshotsDir, fileName);

  try {
    await screenshot({ filename: filePath });
    // Return only relative path
    return `screenshots/${fileName}`;
  } catch (err) {
    throw new Error("Screenshot failed: " + err.message);
  }
}

module.exports = { takeScreenshot };