import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  expect(page).toHaveTitle("Hello World.");
});

test("verify login is successful", async ({ page }) => {
  expect(page.getByText("Logged In Successfully")).toBeInViewport();
});

test("verify to fetch data from api", async ({ request }) => {
  const response = await request.fetch("https://automationexercise.com/api/productsList");
  const data = await response.json();
  console.log("Data: ", data);
  expect(data.status).toBe(200);
});
