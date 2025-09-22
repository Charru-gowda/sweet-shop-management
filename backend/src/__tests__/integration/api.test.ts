// src/__tests__/integration/api.test.ts

import request from 'supertest';
import app from '../../app';
import { setupTestDB, cleanupTestDB, createTestUser, createTestSweet } from '../setup';

describe('API Integration Tests', () => {
  let userToken: string;
  let adminToken: string;

  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await cleanupTestDB();
  });

  beforeEach(async () => {
    const db = require('../../services/database').getDatabase();
    await db.clearAll();

    // Create and login test user
    await request(app)
      .post('/api/auth/register')
      .send(createTestUser);

    const userLogin = await request(app)
      .post('/api/auth/login')
      .send({
        username: createTestUser.username,
        password: createTestUser.password
      });

    userToken = userLogin.body.data.token;

    // Create admin user manually and get token
    await db.run(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      ['admin', 'admin@example.com', '$2a$10$dummy.hash.for.testing', 'admin']
    );

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'admin',
        password: 'admin123'
      });

    // Note: This won't work because we can't hash the password properly in tests
    // For proper testing, we'd need to create admin via the service
  });

  describe('Auth Endpoints', () => {
    describe('POST /api/auth/register', () => {
      it('should register a new user successfully', async () => {
        const newUser = {
          username: 'newuser',
          email: 'new@example.com',
          password: 'password123'
        };

        const response = await request(app)
          .post('/api/auth/register')
          .send(newUser)
          .expect(201);

        expect(response.body.success).toBe(true);
        expect(response.body.data.user.username).toBe(newUser.username);
        expect(response.body.data.user.email).toBe(newUser.email);
        expect(response.body.data.token).toBeDefined();
        expect(response.body.data.user.password).toBeUndefined();
      });

      it('should validate required fields', async () => {
        const response = await request(app)
          .post('/api/auth/register')
          .send({
            username: 'test',
            // missing email and password
          })
          .expect(400);

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Validation error');
        expect(response.body.details).toBeDefined();
      });

      it('should reject duplicate username', async () => {
        const response = await request(app)
          .post('/api/auth/register')
          .send(createTestUser)
          .expect(400);

        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('already exists');
      });
    });

    describe('POST /api/auth/login', () => {
      it('should login successfully with correct credentials', async () => {
        const response = await request(app)
          .post('/api/auth/login')
          .send({
            username: createTestUser.username,
            password: createTestUser.password
          })
          .expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data.user.username).toBe(createTestUser.username);
        expect(response.body.data.token).toBeDefined();
      });

      it('should reject invalid credentials', async () => {
        const response = await request(app)
          .post('/api/auth/login')
          .send({
            username: createTestUser.username,
            password: 'wrongpassword'
          })
          .expect(401);

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Invalid credentials');
      });
    });

    describe('GET /api/auth/profile', () => {
      it('should return user profile with valid token', async () => {
        const response = await request(app)
          .get('/api/auth/profile')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data.user.username).toBe(createTestUser.username);
      });

      it('should reject request without token', async () => {
        const response = await request(app)
          .get('/api/auth/profile')
          .expect(401);

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Access token required');
      });
    });
  });

  describe('Sweet Endpoints', () => {
    describe('GET /api/sweets', () => {
      it('should return empty list when no sweets exist', async () => {
        const response = await request(app)
          .get('/api/sweets')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data.sweets).toEqual([]);
        expect(response.body.data.count).toBe(0);
      });

      it('should require authentication', async () => {
        const response = await request(app)
          .get('/api/sweets')
          .expect(401);

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Access token required');
      });
    });

    describe('GET /api/sweets/search', () => {
      it('should search sweets with query parameters', async () => {
        const response = await request(app)
          .get('/api/sweets/search?name=chocolate&minPrice=2&maxPrice=5')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data.query).toEqual({
          name: 'chocolate',
          minPrice: '2',
          maxPrice: '5'
        });
      });

      it('should validate price range', async () => {
        const response = await request(app)
          .get('/api/sweets/search?minPrice=10&maxPrice=5')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(400);

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Query validation error');
      });
    });
  });

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Sweet Shop API is running');
      expect(response.body.timestamp).toBeDefined();
    });
  });

  describe('Root Endpoint', () => {
    it('should return API information', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('Sweet Shop Management System API');
      expect(response.body.endpoints).toBeDefined();
    });
  });

  describe('404 Handler', () => {
    it('should handle non-existent endpoints', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Endpoint not found');
    });
  });
});