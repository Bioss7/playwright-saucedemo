import { test, expect } from "@playwright/test";

test.describe("Процесс покупки", () => {
  test("Полный flow: логин -> добавление -> чекаут", async ({ page }) => {
    // 1. Логин
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Проверка: убедимся, что логин прошел (ждем загрузки товаров)
    await expect(page.locator(".inventory_list")).toBeVisible();

    // 2. Добавляем товар в корзину
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Проверка: значок корзины должен показывать "1"
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

    // 3. Переходим в корзину
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Проверка: в корзине есть наш товар
    await expect(page.locator(".cart_item")).toHaveCount(1);
    await expect(page.locator(".inventory_item_name")).toHaveText(
      "Sauce Labs Backpack",
    );

    // 4. Чекаут
    await page.locator('[data-test="checkout"]').click();

    // 5. Заполняем форму
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="lastName"]').fill("Doe");
    await page.locator('[data-test="postalCode"]').fill("12345");
    await page.locator('[data-test="continue"]').click();

    // Проверка: мы на странице обзора заказа
    await expect(page.locator('[data-test="finish"]')).toBeVisible();

    // 6. Завершаем покупку
    await page.locator('[data-test="finish"]').click();

    // 7. Финальная проверка: сообщение об успехе
    await expect(page.locator(".complete-header")).toHaveText(
      "Thank you for your order!",
    );
  });
});
