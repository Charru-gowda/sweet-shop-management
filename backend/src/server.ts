// src/server.ts

import dotenv from 'dotenv';
import app from './app';
import { getDatabase } from './services/database';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Initialize database
    const db = getDatabase();
    await db.initialize();
    console.log('✅ Database connected and initialized');

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Sweet Shop API server running on port ${PORT}`);
      console.log(`📍 Local: http://localhost:${PORT}`);
      console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('🛑 SIGTERM received, shutting down gracefully');
  const db = getDatabase();
  await db.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('🛑 SIGINT received, shutting down gracefully');
  const db = getDatabase();
  await db.close();
  process.exit(0);
});

startServer();