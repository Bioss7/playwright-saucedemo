import { test, expect } from '@playwright/test';

test.describe('Заголовки и авторизация', () => {
  
  test('Отправка кастомных заголовков', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
      headers: {
        'Accept': 'application/json',
        'X-Custom-Header': 'my-test-value',
        'User-Agent': 'Playwright-Test/1.0'
      }
    });
    
    expect(response.status()).toBe(200);
    
    // Проверяем, что сервер вернул JSON
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');
  });

  test('Basic Auth авторизация', async ({ request }) => {
    // Используем сервис для тестирования авторизации
    const response = await request.get('https://httpbin.org/basic-auth/user/pass123', {
      headers: {
        'Authorization': 'Basic ' + Buffer.from('user:pass123').toString('base64')
      }
    });
    
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.authenticated).toBe(true);
    expect(result.user).toBe('user');
  });

  test('Bearer Token авторизация (JWT)', async ({ request }) => {
    // Пример с фейковым токеном
    const fakeToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ';
    
    const response = await request.get('https://httpbin.org/bearer', {
      headers: {
        'Authorization': `Bearer ${fakeToken}`
      }
    });
    
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.authenticated).toBe(true);
    expect(result.token).toBe(fakeToken);
  });

  test('Cookie-based авторизация', async ({ request }) => {
    // Устанавливаем куки через заголовок
    const response = await request.get('https://httpbin.org/cookies', {
      headers: {
        'Cookie': 'sessionId=abc123; theme=dark'
      }
    });
    
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.cookies.sessionId).toBe('abc123');
    expect(result.cookies.theme).toBe('dark');
  });
});