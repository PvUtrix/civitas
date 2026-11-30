import { expect, test } from "@playwright/test";
test("priorities change the ranking and persist", async ({ page }) => {
  await page.goto("./#market");
  await expect(page.locator(".society").first()).toContainText("Aurora");
  await page.getByRole("link", { name: "Edit your value priorities" }).click();
  for (const slider of await page.getByRole("slider").all())
    await slider.press("Home");
  await expect(
    page.getByRole("button", { name: "Save priorities" }),
  ).toBeDisabled();
  await page.getByRole("slider", { name: "Low taxation" }).press("End");
  await page.getByRole("button", { name: "Save priorities" }).click();
  await page.reload();
  await expect(page.getByRole("slider", { name: "Low taxation" })).toHaveValue(
    "100",
  );
  await page.goto("./#market");
  await expect(page.locator(".society").first()).toContainText("Liberta");
  await expect(page.locator(".society").first()).toContainText("99% match");
});
test("all service allocations reconcile across societies and incomes", async ({
  page,
}) => {
  await page.goto("./#tax");
  for (const [society, rate] of [
    ["Aurora", 18],
    ["Nordia", 24],
    ["Liberta", 12],
    ["Solaria", 22],
  ] as const) {
    await page.getByLabel("Society", { exact: true }).selectOption(society);
    for (const [key, income] of [
      ["Home", 20000],
      ["End", 500000],
    ] as const) {
      await page.getByRole("slider").press(key);
      const amounts = await page
        .locator("tbody td:last-child")
        .allTextContents();
      expect(amounts).toHaveLength(12);
      expect(
        amounts.reduce((s, n) => s + Number(n.replace(/[$,]/g, "")), 0),
      ).toBe((income * rate) / 100);
    }
  }
  await expect(
    page.getByRole("cell", { name: "Defence", exact: true }),
  ).toBeVisible();
});
test("submit, compare, revise ward votes and award a persistent local mandate", async ({
  page,
}) => {
  await page.goto("./#territory");
  await page.getByRole("button", { name: "Add proposal" }).click();
  for (const [label, v] of [
    ["Operator name", "Vale Works"],
    ["Service continuity plan", "Keep water services running"],
    ["Resident rights safeguards", "Independent appeals"],
    ["Ecological commitments", "Restore river habitat"],
    ["Annual budget (USD)", "2300000"],
  ])
    await page.getByLabel(label, { exact: true }).fill(v);
  await page.getByRole("button", { name: "Submit proposal" }).click();
  await expect(page.getByRole("row", { name: /Vale Works/ })).toContainText(
    "$2,300,000",
  );
  await page.getByRole("button", { name: "Open resident ballot" }).click();
  const finalize = page.getByRole("button", { name: "Finalize round" });
  await expect(finalize).toBeDisabled();
  async function ballot(ward: string, operator: string) {
    await page.getByLabel("Ward delegate").selectOption(ward);
    await page.getByLabel("Ballot choice").selectOption({ label: operator });
    await page.getByRole("button", { name: "Record ward ballot" }).click();
  }
  await ballot("Central ward", "Withhold consent");
  await ballot("Central ward", "Vale Works");
  await ballot("Northern ward", "Vale Works");
  await ballot("Southern ward", "Green Basin Partnership");
  await finalize.click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Stewardship awarded to Vale Works" }),
  ).toBeVisible();
  await page.getByLabel("Territory", { exact: true }).selectOption("1");
  await expect(
    page.getByRole("button", { name: "Add proposal" }),
  ).toBeVisible();
});
test("withheld consent and a fresh round", async ({ page }) => {
  await page.goto("./#territory");
  await page.getByRole("button", { name: "Open resident ballot" }).click();
  for (const ward of ["Central ward", "Northern ward", "Southern ward"]) {
    await page.getByLabel("Ward delegate").selectOption(ward);
    await page.getByLabel("Ballot choice").selectOption("abstain");
    await page.getByRole("button", { name: "Record ward ballot" }).click();
  }
  await page.getByRole("button", { name: "Finalize round" }).click();
  await expect(
    page.getByRole("heading", { name: "No mandate awarded" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Start a fresh demo round" }).click();
  await expect(
    page.getByRole("button", { name: "Open resident ballot" }),
  ).toBeVisible();
});
test("quarter and society filters update the dashboard", async ({ page }) => {
  await page.goto("./#dashboard");
  await expect(page.locator(".metric").first()).toContainText("784,000");
  await page.getByLabel("Reporting quarter").selectOption("1");
  await expect(page.locator(".metric").first()).toContainText("824,000");
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await page.getByLabel("Reporting society").selectOption("Aurora");
  await expect(page.locator(".metric").first()).toContainText("618,000");
  await expect(page.getByText("7 days", { exact: true })).toHaveCount(0);
});
