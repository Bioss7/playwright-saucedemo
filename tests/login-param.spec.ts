import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Массив с тестовыми данными
const users = [
    { username: 'standard_user', password: 'secret_sauce', expectedUrl: /inventory/, shouldSucceed: true },
    { username: 'locked_out_user', password: 'secret_sauce', expectedError: 'locked out', shouldSucceed: false },
    { username: 'problem_user', password: 'secret_sauce', expectedUrl: /inventory/, shouldSucceed: true },
    { username: 'performance_glitch_user', password: 'secret_sauce', expectedUrl: /inventory/, shouldSucceed: true },
];

// Для каждого элемента массива создается отдельный тест
for (const user of users) {
    test(`Проверка логина для пользователя: ${user.username}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(user.username, user.password);

        if (user.shouldSucceed && user.expectedUrl) {
            // Проверяем, что логин успешен
            await expect(page).toHaveURL(user.expectedUrl);
        } else {
            // Проверяем, что есть ошибка
            expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
            expect(await loginPage.getErrorMessage()).toContain(user.expectedError);
        }
    });
}