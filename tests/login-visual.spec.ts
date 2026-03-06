import { test, expect } from '@playwright/test';

test.describe('Визуальные тесты страницы логина', () => {
  
  test('Скриншот страницы логина', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Делаем скриншот всей страницы
    // При первом запуске создастся эталон, при втором - сравнение
    await expect(page).toHaveScreenshot('login-page.png');
  });

  test('Скриншот с заполненными полями', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Заполняем поля
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Делаем скриншот ДО нажатия кнопки
    await expect(page).toHaveScreenshot('login-page-filled.png');
  });
});