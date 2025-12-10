import { test as baseTest } from "@playwright/test";
import { LoginPage } from "@pages/login-page";

type testFixtures = {
  loginPage: LoginPage;
};

export const test = baseTest.extend<testFixtures>({
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await use(login);
  },
});
