// src/routes/index.ts

import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { SweetController } from '../controllers/sweetController';
import { authenticateToken, requireAdmin } from '../middleware/auth';
import { 
  validateSchema, 
  validateQuerySchema,
  registerSchema, 
  loginSchema,
  createSweetSchema,
  updateSweetSchema,
  purchaseSchema,
  restockSchema,
  searchQuerySchema
} from '../middleware/validation';

const router = Router();
const authController = new AuthController();
const sweetController = new SweetController();

// Auth routes
router.post('/auth/register', validateSchema(registerSchema), authController.register);
router.post('/auth/login', validateSchema(loginSchema), authController.login);
router.get('/auth/profile', authenticateToken, authController.getProfile);

// Sweet routes (protected)
router.post('/sweets', 
  authenticateToken, 
  requireAdmin,
  validateSchema(createSweetSchema), 
  sweetController.createSweet
);

router.get('/sweets', 
  authenticateToken, 
  sweetController.getAllSweets
);

router.get('/sweets/search', 
  authenticateToken,
  validateQuerySchema(searchQuerySchema),
  sweetController.searchSweets
);

router.get('/sweets/:id', 
  authenticateToken, 
  sweetController.getSweetById
);

router.put('/sweets/:id', 
  authenticateToken, 
  requireAdmin,
  validateSchema(updateSweetSchema), 
  sweetController.updateSweet
);

router.delete('/sweets/:id', 
  authenticateToken, 
  requireAdmin,
  sweetController.deleteSweet
);

// Inventory routes (protected)
router.post('/sweets/:id/purchase', 
  authenticateToken,
  validateSchema(purchaseSchema),
  sweetController.purchaseSweet
);

router.post('/sweets/:id/restock', 
  authenticateToken,
  requireAdmin,
  validateSchema(restockSchema),
  sweetController.restockSweet
);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Sweet Shop API is running',
    timestamp: new Date().toISOString()
  });
});

export default router;