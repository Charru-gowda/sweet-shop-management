// src/services/authService.ts

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDatabase } from './database';
import { User, LoginRequest, RegisterRequest } from '../types';

export class AuthService {
  private db = getDatabase();
  private jwtSecret = process.env.JWT_SECRET || 'your-secret-key-here';
  private saltRounds = 10;

  async register(userData: RegisterRequest): Promise<{ user: Omit<User, 'password'>, token: string }> {
    const { username, email, password } = userData;

    // Check if user already exists
    const existingUser = await this.db.get<User>(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUser) {
      throw new Error('User already exists with this username or email');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, this.saltRounds);

    // Insert new user
    const result = await this.db.run(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, 'user']
    );

    const userId = result.lastID;
    if (!userId) {
      throw new Error('Failed to create user');
    }

    // Get the created user
    const newUser = await this.db.get<User>(
      'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (!newUser) {
      throw new Error('Failed to retrieve created user');
    }

    // Generate JWT token
    const token = this.generateToken({
      id: newUser.id,
      username: newUser.username,
      role: newUser.role
    });

    return {
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        createdAt: new Date(newUser.createdAt)
      },
      token
    };
  }

  async login(credentials: LoginRequest): Promise<{ user: Omit<User, 'password'>, token: string }> {
    const { username, password } = credentials;

    // Find user by username
    const user = await this.db.get<User>(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate JWT token
    const token = this.generateToken({
      id: user.id,
      username: user.username,
      role: user.role
    });

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: new Date(user.createdAt)
      },
      token
    };
  }

  async getUserById(id: number): Promise<Omit<User, 'password'> | null> {
    const user = await this.db.get<User>(
      'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
      [id]
    );

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      createdAt: new Date(user.createdAt)
    };
  }

  private generateToken(payload: { id: number; username: string; role: string }): string {
    return jwt.sign(payload, this.jwtSecret, { expiresIn: '24h' });
  }

  verifyToken(token: string): { id: number; username: string; role: string } {
    try {
      const decoded = jwt.verify(token, this.jwtSecret) as any;
      return {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role
      };
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
}