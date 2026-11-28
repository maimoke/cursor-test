import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

const first = (page) => page.getByLabel("First number");
const second = (page) => page.getByLabel("Second number");
const equals = (page) => page.getByRole("button", { name: "=" });
const result = (page) => page.locator("#result");

test("shows the sum when = is clicked", async ({ page }) => {
  await first(page).fill("12");
  await second(page).fill("-5");
  await equals(page).click();

  await expect(result(page)).toHaveText("7");
  await expect(result(page)).not.toHaveClass(/error/);
});

test("submits with the Enter key", async ({ page }) => {
  await first(page).fill("40");
  await second(page).fill("2");
  await second(page).press("Enter");

  await expect(result(page)).toHaveText("42");
});

test("updates the result on a second calculation", async ({ page }) => {
  await first(page).fill("1");
  await second(page).fill("1");
  await equals(page).click();
  await expect(result(page)).toHaveText("2");

  await first(page).fill("100");
  await equals(page).click();
  await expect(result(page)).toHaveText("101");
});

test("does not submit when a field is empty", async ({ page }) => {
  let called = false;
  page.on("request", (req) => {
    if (req.url().includes("/api/add")) called = true;
  });

  await first(page).fill("3");
  await equals(page).click();

  await expect(second(page)).toHaveJSProperty("validity.valueMissing", true);
  await expect(result(page)).toHaveText("");
  expect(called).toBe(false);
});

test("does not submit a decimal number", async ({ page }) => {
  await first(page).fill("1.5");
  await second(page).fill("2");
  await equals(page).click();

  await expect(first(page)).toHaveJSProperty("validity.stepMismatch", true);
  await expect(result(page)).toHaveText("");
});

test("shows the server's error message in red", async ({ page }) => {
  await page.route("**/api/add?*", (route) =>
    route.fulfill({ status: 400, json: { error: "Both arguments must be integers" } }),
  );

  await first(page).fill("1");
  await second(page).fill("2");
  await equals(page).click();

  await expect(result(page)).toHaveText("Both arguments must be integers");
  await expect(result(page)).toHaveClass(/error/);
});
