import { Page, expect } from "@playwright/test";

export class LoginPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(username?: string, password?: string) {
    const user = username || process.env.username || process.env.USERNAME || "student";
    const pass = password || process.env.password || process.env.PASSWORD || "Password123";

    // Wait for page to be loaded and form elements to be visible
    await this.page.waitForLoadState("networkidle");
    
    console.log("Waiting for username input...");
    await this.page.waitForSelector("input[name='username']", { state: "visible", timeout: 30000 });
    
    console.log("Waiting for password input...");
    await this.page.waitForSelector("input[name='password']", { state: "visible", timeout: 30000 });

    console.log("Filling login form...");
    await this.page.fill("input[name='username']", user);
    await this.page.fill("input[name='password']", pass);

    // Wait for submit button to be visible and clickable
    // Try multiple selectors in case the button structure varies
    console.log("Waiting for submit button...");
    const submitButtonSelectors = [
      "button[type='submit']",
      "button:has-text('Submit')",
      "button:has-text('Login')",
      "input[type='submit']",
      "button.submit",
      "#submit",
    ];

    let buttonFound = false;
    for (const selector of submitButtonSelectors) {
      try {
        await this.page.waitForSelector(selector, { state: "visible", timeout: 5000 });
        console.log(`Found submit button with selector: ${selector}`);
        await this.page.click(selector);
        buttonFound = true;
        break;
      } catch {
        // Try next selector
        continue;
      }
    }

    if (!buttonFound) {
      // Take a screenshot for debugging
      await this.page.screenshot({ path: "debug-submit-button.png", fullPage: true });
      throw new Error(
        "Submit button not found. Tried selectors: " + submitButtonSelectors.join(", ")
      );
    }

    console.log("Waiting for login success...");
    await this.waitForLoginToBeSuccessfull();
  }

  async waitForLoginToBeSuccessfull() {
    await expect(this.page.getByText("Logged In Successfully")).toBeInViewport();
  }
}
