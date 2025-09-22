// src/controllers/sweetController.ts

import { Request, Response } from 'express';
import { SweetService } from '../services/sweetService';
import { CreateSweetRequest, UpdateSweetRequest, SearchQuery, AuthRequest } from '../types';

const sweetService = new SweetService();

export class SweetController {
  async createSweet(req: AuthRequest, res: Response): Promise<void> {
    try {
      const sweetData: CreateSweetRequest = req.body;
      const sweet = await sweetService.createSweet(sweetData);
      
      res.status(201).json({
        success: true,
        message: 'Sweet created successfully',
        data: { sweet }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to create sweet'
      });
    }
  }

  async getAllSweets(req: Request, res: Response): Promise<void> {
    try {
      const sweets = await sweetService.getAllSweets();
      
      res.status(200).json({
        success: true,
        data: { 
          sweets,
          count: sweets.length
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch sweets'
      });
    }
  }

  async getSweetById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Invalid sweet ID'
        });
        return;
      }

      const sweet = await sweetService.getSweetById(id);
      
      if (!sweet) {
        res.status(404).json({
          success: false,
          message: 'Sweet not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: { sweet }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch sweet'
      });
    }
  }

  async updateSweet(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Invalid sweet ID'
        });
        return;
      }

      const updateData: UpdateSweetRequest = req.body;
      const sweet = await sweetService.updateSweet(id, updateData);
      
      if (!sweet) {
        res.status(404).json({
          success: false,
          message: 'Sweet not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Sweet updated successfully',
        data: { sweet }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to update sweet'
      });
    }
  }

  async deleteSweet(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Invalid sweet ID'
        });
        return;
      }

      const deleted = await sweetService.deleteSweet(id);
      
      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Sweet not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Sweet deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete sweet'
      });
    }
  }

  async searchSweets(req: Request, res: Response): Promise<void> {
    try {
      const query: SearchQuery = req.query;
      const sweets = await sweetService.searchSweets(query);
      
      res.status(200).json({
        success: true,
        data: { 
          sweets,
          count: sweets.length,
          query
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to search sweets'
      });
    }
  }

  async purchaseSweet(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Invalid sweet ID'
        });
        return;
      }

      const quantity = req.body.quantity || 1;
      const sweet = await sweetService.purchaseSweet(id, quantity);
      
      if (!sweet) {
        res.status(404).json({
          success: false,
          message: 'Sweet not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Successfully purchased ${quantity} ${sweet.name}(s)`,
        data: { sweet }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to purchase sweet'
      });
    }
  }

  async restockSweet(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Invalid sweet ID'
        });
        return;
      }

      const { quantity } = req.body;
      const sweet = await sweetService.restockSweet(id, quantity);
      
      if (!sweet) {
        res.status(404).json({
          success: false,
          message: 'Sweet not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Successfully restocked ${quantity} ${sweet.name}(s)`,
        data: { sweet }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to restock sweet'
      });
    }
  }
}