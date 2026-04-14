
const path = require("path");
const { spawn } = require("child_process");

const scripts = [
  path.join(__dirname, "puppeteer.js"),
  path.join(__dirname, "playwright.js"),
  path.join(__dirname, "selenium.js")
];

function runScript(scriptPath) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [scriptPath], {
      stdio: "inherit",
      env: process.env
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${scriptPath} failed with code ${code}`));
      }
    });
  });
}

(async () => {
  for (const script of scripts) {
    console.log(`\n=== Running ${path.basename(script)} ===`);
    await runScript(script);
  }
  console.log("\nAll bot scripts completed.");
})().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
