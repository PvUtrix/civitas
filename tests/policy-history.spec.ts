import { expect, test } from "@playwright/test";

test("policy records follow the selected country and link to its Git history", async ({
  page,
}) => {
  await page.goto("./");
  await page
    .getByRole("link", { name: "Read Solaria’s policy history" })
    .click();
  for (const society of ["Solaria", "Nordia", "Liberta", "Aurora"]) {
    await page.getByLabel("Policy history society").selectOption(society);
    await expect(page).toHaveURL(new RegExp("#code/" + society + "$"));
    await page.reload();
    await expect(
      page.getByRole("heading", { name: society + " policy history" }),
    ).toBeVisible();
    const dates = await page.locator(".policy-timeline time").allTextContents();
    expect(dates.length).toBeGreaterThan(1);
    expect(dates).toEqual([...dates].sort().reverse());
    const path = "main/docs/policy-history/" + society.toLowerCase() + ".json";
    await expect(
      page.getByRole("link", { name: "View Git history" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PvUtrix/civitas/commits/" + path,
    );
    await expect(
      page.getByRole("link", { name: "View source record" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/PvUtrix/civitas/blob/" + path,
    );
  }
});
