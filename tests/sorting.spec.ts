import { test, expect } from "@playwright/test";

test("Сортировка товаров по цене (от высокой к низкой)", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();

  // Ждем загрузки товаров
  await expect(page.locator(".inventory_item")).toHaveCount(6);

  // Кликаем на выпадающий список
  await page.locator('[data-test="product-sort-container"]').click();

  // Способ 2: По значению option (более надежный)
  await page.selectOption('[data-test="product-sort-container"]', "hilo");

  // Проверка: убедимся, что первый товар самый дорогой (Sauce Labs Fleece Jacket)
  const firstItemName = await page
    .locator(".inventory_item_name")
    .first()
    .textContent();
  console.log("firstItemName", firstItemName);
  expect(firstItemName).toContain("Fleece Jacket");
});
