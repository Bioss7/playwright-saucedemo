import { test, expect } from "@playwright/test";

test("Работа с чекбоксом", async ({ page }) => {
  // Используем сайт для тренировки чекбоксов
  await page.goto("https://the-internet.herokuapp.com/checkboxes");

  // Отмечаем первый чекбокс (если он не отмечен)
  const firstCheckbox = page.locator('input[type="checkbox"]').first();
  if (!(await firstCheckbox.isChecked())) {
    await firstCheckbox.check(); // Ставим галочку
  }

  // Проверяем, что он отмечен
  await expect(firstCheckbox).toBeChecked();

  // Снимаем галочку со второго
  const secondCheckbox = page.locator('input[type="checkbox"]').nth(1);
  if (await secondCheckbox.isChecked()) {
    await secondCheckbox.uncheck(); // Снимаем галочку
  }

  await expect(secondCheckbox).not.toBeChecked();
});
