import { test, expect } from "@playwright/test";
test("registry navigation and selected society", async ({ page }) => {
  await page.goto("./");
  for (const link of await page.locator("nav a").all()) {
    const label = await link.innerText();
    await link.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      label === "Overview" ? "Registry overview" : label,
    );
  }
  await page.getByRole("link", { name: "Society marketplace" }).click();
  await page.getByRole("button", { name: /Nordia/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nordia");
  await page.getByRole("button", { name: /Model taxes/ }).click();
  await expect(page.getByLabel("Society", { exact: true })).toHaveValue(
    "Nordia",
  );
});
test("income range and allocation", async ({ page }) => {
  await page.goto("./#tax/Aurora");
  const check = async (values: string[]) =>
    expect(page.locator(".fact span")).toHaveText(values);
  await check(["$18,000", "$7,200", "$9,000", "$1,800", "$82,000"]);
  await page.getByRole("slider").press("Home");
  await check(["$3,600", "$1,440", "$1,800", "$360", "$16,400"]);
  await page.getByRole("slider").press("End");
  await check(["$90,000", "$36,000", "$45,000", "$9,000", "$410,000"]);
  await page.getByLabel("Society", { exact: true }).selectOption("Liberta");
  await check(["$60,000", "$24,000", "$30,000", "$6,000", "$440,000"]);
});
test("confirmation, residence and persistent membership history", async ({
  page,
}) => {
  await page.goto("./#review/Aurora");
  const submit = page.getByRole("button", {
    name: "Confirm simulated membership",
  });
  await expect(submit).toBeDisabled();
  await page.getByLabel("Reason for leaving").selectOption("Political course");
  await expect(submit).toBeDisabled();
  await page.getByRole("checkbox").check();
  await submit.click();
  await expect(page.locator(".record").first()).toContainText(
    "Solaria → Aurora",
  );
  await page.reload();
  await expect(page.locator(".record").first()).toContainText(
    "Political course",
  );
  await page.getByRole("link", { name: "Living anywhere" }).click();
  await expect(page.locator(".fact span").first()).toHaveText("Solaria");
  await page.goto("./#review/Nordia");
  await page
    .getByLabel("Residence plan")
    .selectOption("Relocate to the new society");
  await page.getByLabel("Reason for leaving").selectOption("Quality of life");
  await page.getByRole("checkbox").check();
  await submit.click();
  await expect(page.locator(".record").first()).toContainText(
    "Aurora → Nordia",
  );
  await page.getByRole("link", { name: "Living anywhere" }).click();
  await expect(page.locator(".fact span").first()).toHaveText("Nordia");
});
test("mobile navigation and society photos", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("./");
  for (const img of await page.locator(".landscape img").all())
    await expect
      .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByRole("link", { name: "My social contract" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "My social contract",
  );
});
