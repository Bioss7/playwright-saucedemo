import { test, expect } from '@playwright/test';

test.describe('Базовые API-тесты', () => {
  
  // GET-запрос: получение списка постов
  test('GET /posts - получение всех постов', async ({ request }) => {
    // request - это встроенная фикстура Playwright для API-запросов
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');
    
    // Проверяем статус код
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy(); // true для 200-299
    
    // Получаем тело ответа в виде JSON
    const posts = await response.json();
    
    // Проверяем структуру ответа
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
    
    // Проверяем первый пост
    const firstPost = posts[0];
    expect(firstPost).toHaveProperty('id');
    expect(firstPost).toHaveProperty('title');
    expect(firstPost).toHaveProperty('body');
    expect(firstPost).toHaveProperty('userId');
    
    console.log(`Получено ${posts.length} постов`);
    console.log('Первый пост:', firstPost.title);
  });

  // GET-запрос с параметром
  test('GET /posts/1 - получение конкретного поста', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    expect(response.status()).toBe(200);
    
    const post = await response.json();
    
    // Проверяем конкретные значения
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  // GET-запрос с query параметрами (фильтрация)
  test('GET /posts?userId=1 - фильтрация по userId', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        userId: 1 // ?userId=1
      }
    });
    
    expect(response.status()).toBe(200);
    
    const posts = await response.json();
    
    // Проверяем, что все посты принадлежат userId=1
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
    
    console.log(`Найдено ${posts.length} постов для userId=1`);
  });

  // POST-запрос: создание нового ресурса
  test('POST /posts - создание нового поста', async ({ request }) => {
    const newPost = {
      title: 'Мой тестовый пост',
      body: 'Это содержание моего тестового поста',
      userId: 1
    };
    
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: newPost // Playwright автоматически преобразует в JSON
    });
    
    // Для POST обычно возвращается 201 Created
    expect(response.status()).toBe(201);
    
    const createdPost = await response.json();
    
    // Проверяем, что сервер вернул наш пост с присвоенным id
    expect(createdPost).toMatchObject(newPost); // Проверяем, что все поля совпадают
    expect(createdPost).toHaveProperty('id');
    expect(createdPost.id).toBeDefined();
    
    console.log('Создан пост с id:', createdPost.id);
  });

  // PUT-запрос: полное обновление
  test('PUT /posts/1 - обновление поста', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Обновленный заголовок',
      body: 'Обновленное содержание',
      userId: 1
    };
    
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: updatedPost
    });
    
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.title).toBe('Обновленный заголовок');
  });

  // PATCH-запрос: частичное обновление
  test('PATCH /posts/1 - частичное обновление', async ({ request }) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
      data: {
        title: 'Только заголовок изменился'
      }
    });
    
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.title).toBe('Только заголовок изменился');
    // Остальные поля должны сохраниться
    expect(result.body).toBeDefined();
  });

  // DELETE-запрос: удаление
  test('DELETE /posts/1 - удаление поста', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    
    // DELETE обычно возвращает 200 OK или 204 No Content
    expect(response.status()).toBe(200);
    
    // Для 204 No Content response.json() упадет, поэтому проверяем по-разному
    if (response.status() === 204) {
      const text = await response.text();
      expect(text).toBe('');
    } else {
      const result = await response.json();
      expect(result).toEqual({}); // Пустой объект
    }
  });
});