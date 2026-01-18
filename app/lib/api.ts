// app/lib/api.ts
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'ADMIN' | 'CLIENT';
}

export interface AuthResponse {
  token: string;
  role: 'ADMIN' | 'CLIENT';
  name: string;
}

export interface ErrorResponse {
  message: string;
}

// NOUVELLES INTERFACES POUR LE DASHBOARD
export interface AdminStats {
  revenue: number;
  products: number;
  users: number;
  orders: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface TopProduct {
  name: string;
  sales: number;
}

// URLS
const AUTH_URL = 'http://localhost:8080/api/auth';
const ADMIN_STATS_URL = 'http://localhost:8080/api/admin/stats';

export const api = {
  // AUTH
  register: (data: RegisterData) =>
    fetch(`${AUTH_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),

  login: (data: LoginData) =>
    fetch(`${AUTH_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),

  adminRegister: (data: RegisterData) =>
    fetch(`${AUTH_URL}/admin/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),

  // ADMIN DASHBOARD STATS – DYNAMIQUES !
  getAdminStats: (token: string) =>
    fetch(`${ADMIN_STATS_URL}/summary`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }),

  getMonthlyRevenue: (token: string) =>
    fetch(`${ADMIN_STATS_URL}/monthly-revenue`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }),

  getTopProducts: (token: string) =>
    fetch(`${ADMIN_STATS_URL}/top-products`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }),
};