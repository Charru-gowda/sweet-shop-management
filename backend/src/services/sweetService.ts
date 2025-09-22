// src/services/sweetService.ts

import { getDatabase } from './database';
import { Sweet, CreateSweetRequest, UpdateSweetRequest, SearchQuery } from '../types';

export class SweetService {
  private db = getDatabase();

  async createSweet(sweetData: CreateSweetRequest): Promise<Sweet> {
    const { name, category, price, quantity, description, imageUrl } = sweetData;

    const result = await this.db.run(
      `INSERT INTO sweets (name, category, price, quantity, description, image_url, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      [name, category, price, quantity, description || null, imageUrl || null]
    );

    const sweetId = result.lastID;
    if (!sweetId) {
      throw new Error('Failed to create sweet');
    }

    const newSweet = await this.db.get<any>(
      'SELECT * FROM sweets WHERE id = ?',
      [sweetId]
    );

    if (!newSweet) {
      throw new Error('Failed to retrieve created sweet');
    }

    return this.mapDbRowToSweet(newSweet);
  }

  async getAllSweets(): Promise<Sweet[]> {
    const sweets = await this.db.all<any>('SELECT * FROM sweets ORDER BY name ASC');
    return sweets.map(sweet => this.mapDbRowToSweet(sweet));
  }

  async getSweetById(id: number): Promise<Sweet | null> {
    const sweet = await this.db.get<any>('SELECT * FROM sweets WHERE id = ?', [id]);
    return sweet ? this.mapDbRowToSweet(sweet) : null;
  }

  async updateSweet(id: number, updateData: UpdateSweetRequest): Promise<Sweet | null> {
    const sweet = await this.getSweetById(id);
    if (!sweet) {
      return null;
    }

    const updates: string[] = [];
    const values: any[] = [];

    if (updateData.name !== undefined) {
      updates.push('name = ?');
      values.push(updateData.name);
    }
    if (updateData.category !== undefined) {
      updates.push('category = ?');
      values.push(updateData.category);
    }
    if (updateData.price !== undefined) {
      updates.push('price = ?');
      values.push(updateData.price);
    }
    if (updateData.quantity !== undefined) {
      updates.push('quantity = ?');
      values.push(updateData.quantity);
    }
    if (updateData.description !== undefined) {
      updates.push('description = ?');
      values.push(updateData.description);
    }
    if (updateData.imageUrl !== undefined) {
      updates.push('image_url = ?');
      values.push(updateData.imageUrl);
    }

    if (updates.length === 0) {
      return sweet;
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    await this.db.run(
      `UPDATE sweets SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return await this.getSweetById(id);
  }

  async deleteSweet(id: number): Promise<boolean> {
    const result = await this.db.run('DELETE FROM sweets WHERE id = ?', [id]);
    return (result.changes || 0) > 0;
  }

  async searchSweets(query: SearchQuery): Promise<Sweet[]> {
    let sql = 'SELECT * FROM sweets WHERE 1=1';
    const params: any[] = [];

    if (query.name) {
      sql += ' AND name LIKE ?';
      params.push(`%${query.name}%`);
    }

    if (query.category) {
      sql += ' AND category LIKE ?';
      params.push(`%${query.category}%`);
    }

    if (query.minPrice !== undefined) {
      sql += ' AND price >= ?';
      params.push(query.minPrice);
    }

    if (query.maxPrice !== undefined) {
      sql += ' AND price <= ?';
      params.push(query.maxPrice);
    }

    sql += ' ORDER BY name ASC';

    const sweets = await this.db.all<any>(sql, params);
    return sweets.map(sweet => this.mapDbRowToSweet(sweet));
  }

  async purchaseSweet(id: number, quantity: number = 1): Promise<Sweet | null> {
    const sweet = await this.getSweetById(id);
    if (!sweet) {
      return null;
    }

    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity in stock');
    }

    const newQuantity = sweet.quantity - quantity;
    return await this.updateSweet(id, { quantity: newQuantity });
  }

  async restockSweet(id: number, quantity: number): Promise<Sweet | null> {
    const sweet = await this.getSweetById(id);
    if (!sweet) {
      return null;
    }

    const newQuantity = sweet.quantity + quantity;
    return await this.updateSweet(id, { quantity: newQuantity });
  }

  private mapDbRowToSweet(row: any): Sweet {
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      price: row.price,
      quantity: row.quantity,
      description: row.description,
      imageUrl: row.image_url,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    };
  }
}