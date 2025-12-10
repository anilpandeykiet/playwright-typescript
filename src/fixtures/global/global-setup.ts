import { chromium, FullConfig } from "@playwright/test";
import { LoginPage } from "@pages/login-page";
import * as path from "path";
import * as fs from "fs";

async function globalSetup(_config: FullConfig) {
  const baseURL = process.env.base_url || process.env.BASE_URL;
  const username = process.env.username || process.env.USERNAME;
  const password = process.env.password || process.env.PASSWORD;

  if (!baseURL || !username || !password) {
    throw new Error("Missing required environment variables: base_url, username, or password");
  }

  console.log(`Global setup: Navigating to ${baseURL}`);
  console.log(`Using credentials: username=${username}`);

  // Launch browser in headed mode if HEADED env is set or DEBUG is true
  const shouldRunHeaded = process.env.HEADED === "true" || process.env.DEBUG === "true";
  console.log(`Browser mode: ${shouldRunHeaded ? "headed" : "headless"}`);

  const browser = await chromium.launch({
    headless: !shouldRunHeaded,
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log("Navigating to login page...");
    // Navigate to login page with wait until network is idle
    await page.goto(baseURL, { waitUntil: "networkidle", timeout: 60000 });

    console.log("Page loaded, waiting for login form...");

    // Perform login
    const loginPage = new LoginPage(page);
    await loginPage.login();

    // Save authenticated state
    // Resolve from project root (where playwright.config.ts is located)
    const projectRoot = path.resolve(__dirname, "../../../");
    const storageStatePath = path.resolve(projectRoot, ".auth/storage-state.json");

    // Ensure .auth directory exists
    const authDir = path.dirname(storageStatePath);
    if (!fs.existsSync(authDir)) {
      fs.mkdirSync(authDir, { recursive: true });
    }

    await context.storageState({ path: storageStatePath });

    console.log(`Authentication successful. Storage state saved to: ${storageStatePath}`);
  } catch (error) {
    console.error("Global setup failed:", error);
    throw error;
  } finally {
    await browser.close();
  }
}

export default globalSetup;
