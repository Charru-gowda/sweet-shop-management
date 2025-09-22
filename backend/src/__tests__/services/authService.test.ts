// src/__tests__/services/authService.test.ts

import { AuthService } from '../../services/authService';
import { setupTestDB, cleanupTestDB, createTestUser } from '../setup';

describe('AuthService', () => {
  let authService: AuthService;

  beforeAll(async () => {
    await setupTestDB();
    authService = new AuthService();
  });

  afterAll(async () => {
    await cleanupTestDB();
  });

  afterEach(async () => {
    const db = require('../../services/database').getDatabase();
    await db.clearAll();
  });

  describe('register', () => {
    it('should successfully register a new user', async () => {
      const result = await authService.register(createTestUser);

      expect(result.user.username).toBe(createTestUser.username);
      expect(result.user.email).toBe(createTestUser.email);
      expect(result.user.role).toBe('user');
      expect(result.user.id).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw error when user already exists with same username', async () => {
      await authService.register(createTestUser);

      await expect(authService.register({
        ...createTestUser,
        email: 'different@example.com'
      })).rejects.toThrow('User already exists with this username or email');
    });

    it('should throw error when user already exists with same email', async () => {
      await authService.register(createTestUser);

      await expect(authService.register({
        ...createTestUser,
        username: 'differentuser'
      })).rejects.toThrow('User already exists with this username or email');
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      await authService.register(createTestUser);
    });

    it('should successfully login with correct credentials', async () => {
      const result = await authService.login({
        username: createTestUser.username,
        password: createTestUser.password
      });

      expect(result.user.username).toBe(createTestUser.username);
      expect(result.user.email).toBe(createTestUser.email);
      expect(result.token).toBeDefined();
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw error with incorrect username', async () => {
      await expect(authService.login({
        username: 'wronguser',
        password: createTestUser.password
      })).rejects.toThrow('Invalid credentials');
    });

    it('should throw error with incorrect password', async () => {
      await expect(authService.login({
        username: createTestUser.username,
        password: 'wrongpassword'
      })).rejects.toThrow('Invalid credentials');
    });
  });

  describe('getUserById', () => {
    it('should return user when found', async () => {
      const registered = await authService.register(createTestUser);
      const user = await authService.getUserById(registered.user.id);

      expect(user).toBeDefined();
      expect(user!.id).toBe(registered.user.id);
      expect(user!.username).toBe(createTestUser.username);
      expect(user).not.toHaveProperty('password');
    });

    it('should return null when user not found', async () => {
      const user = await authService.getUserById(999);
      expect(user).toBeNull();
    });
  });

  describe('verifyToken', () => {
    it('should successfully verify valid token', async () => {
      const registered = await authService.register(createTestUser);
      const decoded = authService.verifyToken(registered.token);

      expect(decoded.id).toBe(registered.user.id);
      expect(decoded.username).toBe(createTestUser.username);
      expect(decoded.role).toBe('user');
    });

    it('should throw error for invalid token', () => {
      expect(() => {
        authService.verifyToken('invalid-token');
      }).toThrow('Invalid token');
    });
  });
});