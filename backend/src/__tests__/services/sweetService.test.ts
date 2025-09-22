// src/__tests__/services/sweetService.test.ts

import { SweetService } from '../../services/sweetService';
import { setupTestDB, cleanupTestDB, createTestSweet } from '../setup';

describe('SweetService', () => {
  let sweetService: SweetService;

  beforeAll(async () => {
    await setupTestDB();
    sweetService = new SweetService();
  });

  afterAll(async () => {
    await cleanupTestDB();
  });

  afterEach(async () => {
    const db = require('../../services/database').getDatabase();
    await db.clearAll();
  });

  describe('createSweet', () => {
    it('should successfully create a sweet', async () => {
      const sweet = await sweetService.createSweet(createTestSweet);

      expect(sweet.name).toBe(createTestSweet.name);
      expect(sweet.category).toBe(createTestSweet.category);
      expect(sweet.price).toBe(createTestSweet.price);
      expect(sweet.quantity).toBe(createTestSweet.quantity);
      expect(sweet.description).toBe(createTestSweet.description);
      expect(sweet.imageUrl).toBe(createTestSweet.imageUrl);
      expect(sweet.id).toBeDefined();
      expect(sweet.createdAt).toBeDefined();
      expect(sweet.updatedAt).toBeDefined();
    });
  });

  describe('getAllSweets', () => {
    it('should return empty array when no sweets exist', async () => {
      const sweets = await sweetService.getAllSweets();
      expect(sweets).toEqual([]);
    });

    it('should return all sweets when they exist', async () => {
      const sweet1 = await sweetService.createSweet(createTestSweet);
      const sweet2 = await sweetService.createSweet({
        ...createTestSweet,
        name: 'Gummy Bears',
        category: 'Gummy'
      });

      const sweets = await sweetService.getAllSweets();
      expect(sweets).toHaveLength(2);
      expect(sweets.map(s => s.name)).toContain(sweet1.name);
      expect(sweets.map(s => s.name)).toContain(sweet2.name);
    });
  });

  describe('getSweetById', () => {
    it('should return sweet when found', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const found = await sweetService.getSweetById(created.id);

      expect(found).toBeDefined();
      expect(found!.id).toBe(created.id);
      expect(found!.name).toBe(createTestSweet.name);
    });

    it('should return null when sweet not found', async () => {
      const sweet = await sweetService.getSweetById(999);
      expect(sweet).toBeNull();
    });
  });

  describe('updateSweet', () => {
    it('should successfully update sweet properties', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const updates = {
        name: 'Updated Chocolate',
        price: 3.99,
        quantity: 50
      };

      const updated = await sweetService.updateSweet(created.id, updates);

      expect(updated).toBeDefined();
      expect(updated!.name).toBe(updates.name);
      expect(updated!.price).toBe(updates.price);
      expect(updated!.quantity).toBe(updates.quantity);
      expect(updated!.category).toBe(createTestSweet.category); // unchanged
    });

    it('should return null when sweet not found', async () => {
      const result = await sweetService.updateSweet(999, { name: 'Test' });
      expect(result).toBeNull();
    });

    it('should update only provided fields', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const updated = await sweetService.updateSweet(created.id, { price: 5.99 });

      expect(updated!.price).toBe(5.99);
      expect(updated!.name).toBe(createTestSweet.name); // unchanged
      expect(updated!.quantity).toBe(createTestSweet.quantity); // unchanged
    });
  });

  describe('deleteSweet', () => {
    it('should successfully delete existing sweet', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const deleted = await sweetService.deleteSweet(created.id);

      expect(deleted).toBe(true);
      
      const found = await sweetService.getSweetById(created.id);
      expect(found).toBeNull();
    });

    it('should return false when sweet not found', async () => {
      const deleted = await sweetService.deleteSweet(999);
      expect(deleted).toBe(false);
    });
  });

  describe('searchSweets', () => {
    beforeEach(async () => {
      await sweetService.createSweet({
        name: 'Milk Chocolate',
        category: 'Chocolate',
        price: 2.50,
        quantity: 50
      });
      
      await sweetService.createSweet({
        name: 'Dark Chocolate',
        category: 'Chocolate', 
        price: 3.50,
        quantity: 30
      });

      await sweetService.createSweet({
        name: 'Gummy Bears',
        category: 'Gummy',
        price: 1.99,
        quantity: 100
      });
    });

    it('should search by name', async () => {
      const results = await sweetService.searchSweets({ name: 'chocolate' });
      expect(results).toHaveLength(2);
      expect(results.every(s => s.name.toLowerCase().includes('chocolate'))).toBe(true);
    });

    it('should search by category', async () => {
      const results = await sweetService.searchSweets({ category: 'Chocolate' });
      expect(results).toHaveLength(2);
      expect(results.every(s => s.category === 'Chocolate')).toBe(true);
    });

    it('should search by price range', async () => {
      const results = await sweetService.searchSweets({ minPrice: 2.00, maxPrice: 3.00 });
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Milk Chocolate');
    });

    it('should combine multiple search criteria', async () => {
      const results = await sweetService.searchSweets({ 
        category: 'Chocolate',
        maxPrice: 3.00
      });
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Milk Chocolate');
    });
  });

  describe('purchaseSweet', () => {
    it('should successfully purchase sweet with sufficient quantity', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const purchased = await sweetService.purchaseSweet(created.id, 5);

      expect(purchased).toBeDefined();
      expect(purchased!.quantity).toBe(createTestSweet.quantity - 5);
    });

    it('should throw error when insufficient quantity', async () => {
      const created = await sweetService.createSweet({
        ...createTestSweet,
        quantity: 2
      });

      await expect(
        sweetService.purchaseSweet(created.id, 5)
      ).rejects.toThrow('Insufficient quantity in stock');
    });

    it('should default to quantity 1 when not specified', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const purchased = await sweetService.purchaseSweet(created.id);

      expect(purchased!.quantity).toBe(createTestSweet.quantity - 1);
    });

    it('should return null when sweet not found', async () => {
      const result = await sweetService.purchaseSweet(999);
      expect(result).toBeNull();
    });
  });

  describe('restockSweet', () => {
    it('should successfully restock sweet', async () => {
      const created = await sweetService.createSweet(createTestSweet);
      const restocked = await sweetService.restockSweet(created.id, 25);

      expect(restocked).toBeDefined();
      expect(restocked!.quantity).toBe(createTestSweet.quantity + 25);
    });

    it('should return null when sweet not found', async () => {
      const result = await sweetService.restockSweet(999, 10);
      expect(result).toBeNull();
    });
  });
});