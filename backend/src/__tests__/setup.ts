// src/__tests__/setup.ts

import path from 'path';
import { getDatabase } from '../services/database';

export const setupTestDB = async () => {
  const testDbPath = path.join(__dirname, '../../test.db');
  const db = getDatabase(testDbPath);
  await db.initialize();
  return db;
};

export const cleanupTestDB = async () => {
  const db = getDatabase();
  await db.clearAll();
  await db.close();
};

export const createTestUser = {
  username: 'testuser',
  email: 'test@example.com',
  password: 'password123'
};

export const createTestAdmin = {
  username: 'admin',
  email: 'admin@example.com', 
  password: 'admin123'
};

export const createTestSweet = {
  name: 'Chocolate Bar',
  category: 'Chocolate',
  price: 2.99,
  quantity: 100,
  description: 'Delicious milk chocolate bar',
  imageUrl: 'https://example.com/chocolate.jpg'
};