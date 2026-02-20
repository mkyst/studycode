import { expect, test } from "@playwright/test";

test("homepage loads and navigates to resources", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("3 分钟找到下一条正确学习资料")).toBeVisible();
  await page.getByRole("link", { name: "打开资料库" }).click();
  await expect(page).toHaveURL(/\/resources/);
});
