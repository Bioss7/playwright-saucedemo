import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Тесты с хуками', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    // Этот код выполнится ПЕРЕД КАЖДЫМ тестом
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.waitForPageLoad();
    });

    // Этот код выполнится ПОСЛЕ КАЖДОГО теста (даже если он упал)
    test.afterEach(async ({ page }) => {
        // Например, можно сделать скриншот или очистить cookies
        console.log('Тест завершен');
    });

    test('Проверка наличия товаров', async () => {
        const itemCount = await inventoryPage.inventoryItems.count();
        expect(itemCount).toBe(6);
    });

    test('Добавление товара в корзину', async () => {
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        expect(await inventoryPage.getCartItemCount()).toBe(1);
    });

    test('Сортировка товаров', async () => {
        await inventoryPage.sortProductsBy('hilo'); // High to low
        const itemNames = await inventoryPage.getInventoryItemNames();
        expect(itemNames[0]).toContain('Fleece Jacket'); // Самый дорогой
    });
});