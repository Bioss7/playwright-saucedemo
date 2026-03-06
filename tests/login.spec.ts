import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Тесты авторизации с POM', () => {
    test('Успешный логин', async ({ page }) => {
        // Создаем объекты страниц
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        // Используем методы
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');

        // Проверки
        await inventoryPage.waitForPageLoad();
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('Неуспешный логин с заблокированным пользователем', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login('locked_out_user', 'secret_sauce');

        // Проверяем ошибку через метод Page Object
        expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
        expect(await loginPage.getErrorMessage()).toContain('locked out');
    });
});