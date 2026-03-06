# 🎭 Автотесты на Playwright

Проект с автотестами для [saucedemo.com](https://www.saucedemo.com/) с использованием [Playwright](https://playwright.dev/).

## 🚀 Быстрый старт

### Установка

```bash
# Клонировать репозиторий
git clone <your-repo-url>
cd <project-folder>

# Установить зависимости
npm install

# Установить браузеры для Playwright
npx playwright install
```

## 📋 Доступные команды

### Запуск тестов

| Команда | Описание |
|---------|----------|
| `npx playwright test` | Запустить **все тесты** в headless-режиме (без интерфейса) |
| `npx playwright test --headed` | Запустить тесты с **открытым браузером** (визуальный режим) |
| `npx playwright test --ui` | Запустить тесты в **интерактивном UI-режиме** (удобно для отладки) |

### Запуск конкретных тестов

```bash
# Запустить конкретный файл со сценариями логина
npx playwright test tests/login.spec.ts

# Запустить тесты корзины с открытым браузером
npx playwright test tests/cart.spec.ts --headed
```

### Отладка

```bash
# Запустить тест логина с отладчиком и пошаговым выполнением
npx playwright test tests/login.spec.ts --debug
```

### Генерация тестов

```bash
# Записать действия в браузере и автоматически сгенерировать код теста
npx playwright codegen https://www.saucedemo.com/
```

### Отчеты

```bash
# Открыть HTML-отчет о последнем запуске тестов
npx playwright show-report
```

## 🔧 Полезные ссылки

- [Документация Playwright](https://playwright.dev/docs/intro)
- [SauceDemo - тестовый стенд](https://www.saucedemo.com/)