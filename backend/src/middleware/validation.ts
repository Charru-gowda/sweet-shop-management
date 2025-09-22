// src/middleware/validation.ts

import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';

export const validateSchema = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details.map(detail => detail.message)
      });
    }
    next();
  };
};

export const validateQuerySchema = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.query);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Query validation error',
        details: error.details.map(detail => detail.message)
      });
    }
    next();
  };
};

// Auth validation schemas
export const registerSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

// Sweet validation schemas
export const createSweetSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  category: Joi.string().min(1).max(50).required(),
  price: Joi.number().positive().required(),
  quantity: Joi.number().integer().min(0).required(),
  description: Joi.string().max(500).optional(),
  imageUrl: Joi.string().uri().optional()
});

export const updateSweetSchema = Joi.object({
  name: Joi.string().min(1).max(100).optional(),
  category: Joi.string().min(1).max(50).optional(),
  price: Joi.number().positive().optional(),
  quantity: Joi.number().integer().min(0).optional(),
  description: Joi.string().max(500).optional(),
  imageUrl: Joi.string().uri().optional()
});

export const purchaseSchema = Joi.object({
  quantity: Joi.number().integer().positive().optional().default(1)
});

export const restockSchema = Joi.object({
  quantity: Joi.number().integer().positive().required()
});

export const searchQuerySchema = Joi.object({
  name: Joi.string().optional(),
  category: Joi.string().optional(),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional()
}).custom((value, helpers) => {
  if (value.minPrice && value.maxPrice && value.minPrice > value.maxPrice) {
    return helpers.error('custom.minPriceGreaterThanMax');
  }
  return value;
}, 'Price range validation').messages({
  'custom.minPriceGreaterThanMax': 'minPrice cannot be greater than maxPrice'
});