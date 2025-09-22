// src/services/api.ts

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface User {
  id: number;
  username: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface CreateSweetRequest {
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  imageUrl?: string;
}

export interface UpdateSweetRequest {
  name?: string;
  category?: string;
  price?: number;
  quantity?: number;
  description?: string;
  imageUrl?: string;
}

export interface SearchQuery {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

// API Response wrapper
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// Auth API
export const authAPI = {
  setAuthToken: (token: string) => {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },

  removeAuthToken: () => {
    delete apiClient.defaults.headers.common['Authorization'];
  },

  register: (userData: RegisterRequest): Promise<ApiResponse<{ user: User; token: string }>> =>
    apiClient.post('/auth/register', userData).then(res => res.data),

  login: (credentials: LoginRequest): Promise<ApiResponse<{ user: User; token: string }>> =>
    apiClient.post('/auth/login', credentials).then(res => res.data),

  getProfile: (): Promise<ApiResponse<{ user: User }>> =>
    apiClient.get('/auth/profile').then(res => res.data),
};

// Sweet API
export const sweetAPI = {
  getAll: (): Promise<ApiResponse<{ sweets: Sweet[]; count: number }>> =>
    apiClient.get('/sweets').then(res => res.data),

  getById: (id: number): Promise<ApiResponse<{ sweet: Sweet }>> =>
    apiClient.get(`/sweets/${id}`).then(res => res.data),

  search: (query: SearchQuery): Promise<ApiResponse<{ sweets: Sweet[]; count: number; query: SearchQuery }>> =>
    apiClient.get('/sweets/search', { params: query }).then(res => res.data),

  create: (sweetData: CreateSweetRequest): Promise<ApiResponse<{ sweet: Sweet }>> =>
    apiClient.post('/sweets', sweetData).then(res => res.data),

  update: (id: number, updateData: UpdateSweetRequest): Promise<ApiResponse<{ sweet: Sweet }>> =>
    apiClient.put(`/sweets/${id}`, updateData).then(res => res.data),

  delete: (id: number): Promise<ApiResponse<{}>> =>
    apiClient.delete(`/sweets/${id}`).then(res => res.data),

  purchase: (id: number, quantity?: number): Promise<ApiResponse<{ sweet: Sweet }>> =>
    apiClient.post(`/sweets/${id}/purchase`, { quantity }).then(res => res.data),

  restock: (id: number, quantity: number): Promise<ApiResponse<{ sweet: Sweet }>> =>
    apiClient.post(`/sweets/${id}/restock`, { quantity }).then(res => res.data),
};

// Health API
export const healthAPI = {
  check: (): Promise<ApiResponse<{ timestamp: string }>> =>
    apiClient.get('/health').then(res => res.data),
};

// Request interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      authAPI.removeAuthToken();
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;