const request = require('supertest');
const app = require('../app');

describe('CampusPrep API Core & Security Tests', () => {
  test('GET /api/health returns 200 and API status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('CampusPrep API is running');
  });

  test('GET /api/nonexistent returns 404', async () => {
    const res = await request(app).get('/api/nonexistent');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('Protected routes reject unauthenticated requests with 401', async () => {
    const endpoints = [
      '/api/auth/me',
      '/api/students/dashboard',
      '/api/questions',
      '/api/mock-tests',
      '/api/coding/problems',
      '/api/interviews',
      '/api/companies',
      '/api/roadmap',
      '/api/announcements',
      '/api/admin/dashboard',
    ];

    for (const endpoint of endpoints) {
      const res = await request(app).get(endpoint);
      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    }
  });

  test('POST /api/auth/register validates required fields and returns 400', async () => {
    const res = await request(app).post('/api/auth/register').send({
      email: 'invalid-email',
      password: '123',
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/login validates email and password and returns 400', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'not-an-email',
      password: '',
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
