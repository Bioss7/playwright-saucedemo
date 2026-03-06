import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage, CheckoutPage } from '../pages/CartPage';

test.describe('Полный сценарий покупки с POM', () => {
    test('Пользователь покупает товар', async ({ page }) => {
        // Инициализация страниц
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Шаг 1: Логин
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.waitForPageLoad();

        // Шаг 2: Добавляем товар
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        expect(await inventoryPage.getCartItemCount()).toBe(1);

        // Шаг 3: Переходим в корзину
        await inventoryPage.goToCart();
        expect(await cartPage.getCartItemCount()).toBe(1);

        // Шаг 4: Чекаут
        await cartPage.proceedToCheckout();

        // Шаг 5: Заполняем данные
        await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');

        // Шаг 6: Финализируем
        await checkoutPage.finishCheckout();

        // Шаг 7: Проверяем успех
        expect(await checkoutPage.getSuccessMessage()).toBe('Thank you for your order!');
    });
});