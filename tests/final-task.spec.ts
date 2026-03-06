import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";

test.describe("Финальное задание: Полное тестирование корзины", () => {
  // Хук: выполняем логин перед каждым тестом
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await inventoryPage.waitForPageLoad();
  });

  // ============================================================
  // ТЕСТ 1: Проверка, что все 6 товаров имеют цену и название
  // ============================================================
  test("Товары имеют цену и название", async ({ page }) => {
    // Используем созданный ранее Page Object
    const inventoryPage = new InventoryPage(page);

    // Получаем все названия товаров
    const itemNames = await inventoryPage.getInventoryItemNames();

    // Получаем все цены товаров
    // Локатор для всех цен на странице
    const itemPrices = await page
      .locator(".inventory_item_price")
      .allTextContents();

    // Логируем для наглядности (в отчете будет видно)
    console.log("Найденные товары:");
    for (let i = 0; i < itemNames.length; i++) {
      console.log(`${i + 1}. ${itemNames[i]} - ${itemPrices[i]}`);
    }

    // Проверка 1: Должно быть ровно 6 товаров
    expect(itemNames.length).toBe(6);
    expect(itemPrices.length).toBe(6);

    // Проверка 2: Ни одно название не пустое
    for (const name of itemNames) {
      expect(name.trim()).not.toBe("");
      expect(name).toBeTruthy(); // Дополнительная проверка
    }

    // Проверка 3: Ни одна цена не пустая и соответствует формату
    for (const price of itemPrices) {
      expect(price.trim()).not.toBe("");
      // Проверяем, что цена начинается с $ и содержит цифры
      expect(price).toMatch(/^\$\d+\.\d{2}$/);
    }

    // Проверка 4: Конкретные названия товаров (опционально)
    const expectedFirstItem = "Sauce Labs Backpack";
    expect(itemNames[0]).toBe(expectedFirstItem);
  });

  // ============================================================
  // ТЕСТ 2: Добавление всех товаров в корзину
  // ============================================================
  test("Добавление всех товаров в корзину", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Получаем список всех товаров
    const itemNames = await inventoryPage.getInventoryItemNames();

    // Добавляем каждый товар по очереди
    for (let i = 0; i < itemNames.length; i++) {
      const itemName = itemNames[i];

      // Добавляем товар
      await inventoryPage.addProductToCart(itemName);

      // Проверяем, что счетчик увеличился правильно (i+1, т.к. i начинается с 0)
      const expectedCount = i + 1;
      const actualCount = await inventoryPage.getCartItemCount();

      expect(actualCount).toBe(expectedCount);
      console.log(`✅ Добавлен товар "${itemName}". Счетчик: ${actualCount}`);
    }

    // Финальная проверка: счетчик равен 6
    expect(await inventoryPage.getCartItemCount()).toBe(6);

    // Переходим в корзину и проверяем, что там 6 товаров
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(6);

    // Дополнительно: проверяем названия товаров в корзине
    const cartItemNames = await page
      .locator(".inventory_item_name")
      .allTextContents();
    expect(cartItemNames.sort()).toEqual(itemNames.sort()); // Сравниваем массивы (независимо от порядка)
  });

  // ============================================================
  // ТЕСТ 3: Удаление всех товаров из корзины
  // ============================================================
  test("Очистка корзины", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // ШАГ 1: Сначала добавляем все товары в корзину
    const itemNames = await inventoryPage.getInventoryItemNames();

    for (const itemName of itemNames) {
      await inventoryPage.addProductToCart(itemName);
    }

    // Проверяем, что добавились все 6
    expect(await inventoryPage.getCartItemCount()).toBe(6);
    console.log("✅ Все 6 товаров добавлены в корзину");

    // ШАГ 2: Переходим в корзину
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(6);

    // ШАГ 3: Удаляем товары по одному
    const initialCount = await cartPage.getCartItemCount();

    // Вариант А: Удаляем по индексу (с конца, чтобы не сбивались индексы)
    for (let i = initialCount - 1; i >= 0; i--) {
      await cartPage.removeItemByIndex(i);

      // После каждого удаления проверяем, что количество уменьшилось
      const remainingCount = await cartPage.getCartItemCount();
      expect(remainingCount).toBe(i); // i сейчас = количество оставшихся
      console.log(`🗑️ Удален товар ${i + 1}. Осталось: ${remainingCount}`);
    }

    // ШАГ 4: Проверяем, что корзина пуста
    expect(await cartPage.getCartItemCount()).toBe(0);

    // Проверяем, что бейдж корзины исчез (не виден)
    // Для этого нужно вернуться на страницу товаров
    await cartPage.continueShoppingButton.click();

    // Ждем загрузки страницы и проверяем, что бейджа нет
    await inventoryPage.waitForPageLoad();

    // Проверяем, что элемент .shopping_cart_badge не виден или не существует
    const badge = page.locator(".shopping_cart_badge");
    await expect(badge).toBeHidden();

    console.log("✅ Корзина полностью пуста");
  });

  // ============================================================
  // ДОПОЛНИТЕЛЬНЫЙ ТЕСТ: Удаление конкретного товара по имени
  // ============================================================
  test("Удаление конкретного товара из корзины", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Добавляем два товара
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.addProductToCart("Sauce Labs Bike Light");

    // Переходим в корзину
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(2);

    // Удаляем один конкретный товар по имени
    await cartPage.removeItemByName("Sauce Labs Backpack");

    // Проверяем, что остался только один товар
    expect(await cartPage.getCartItemCount()).toBe(1);

    // Проверяем, что оставшийся товар - это Bike Light
    const remainingItemName = await page
      .locator(".inventory_item_name")
      .textContent();
    expect(remainingItemName).toBe("Sauce Labs Bike Light");

    console.log("✅ Удаление конкретного товара работает");
  });
});
