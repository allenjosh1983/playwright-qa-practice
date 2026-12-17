import { expect, test } from '@playwright/test';

test.describe('JSONPlaceholder posts', () => {
  test('GET /posts/1 returns one post', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ id: 1, userId: expect.any(Number) });
    expect(body.title).toEqual(expect.any(String));
    expect(body.body).toEqual(expect.any(String));
    expect(body.title.length).toBeGreaterThan(0);
  });

  test('POST /posts accepts a new post and echoes it', async ({ request }) => {
    const payload = {
      title: 'QA portfolio check',
      body: 'Created by the API suite',
      userId: 1,
    };

    const response = await request.post('/posts', { data: payload });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toEqual(expect.any(Number));
  });

  test('GET /posts/0 returns 404', async ({ request }) => {
    const response = await request.get('/posts/0');
    expect(response.status()).toBe(404);
  });
});
