// context/AuthContext.tsx
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api, RegisterData, LoginData, AuthResponse, ErrorResponse, User } from '@/app/lib/api';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  sub: string;
  name: string;
  role: 'ADMIN' | 'CLIENT';
  exp: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (data: LoginData) => Promise<User>;  // ← CORRIGÉ : retourne User au lieu de void
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // CHARGE LE TOKEN + DÉCODE LE JWT AU DÉMARRAGE
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      try {
        const decoded: JwtPayload = jwtDecode(savedToken);
        if (decoded.exp * 1000 > Date.now()) {
          setToken(savedToken);
          setUser({
            id: 0,
            name: decoded.name,
            email: decoded.sub,
            phone: '',
            role: decoded.role,
          });
        } else {
          localStorage.removeItem('token');
        }
      } catch (err) {
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (data: LoginData): Promise<User> => {  // ← CORRIGÉ : retourne User
    setIsLoading(true);
    try {
      const res = await api.login(data);
      const result = (await res.json()) as AuthResponse | ErrorResponse;

      if (!res.ok) {
        const error = result as ErrorResponse;
        throw new Error(error.message || 'Identifiants incorrects');
      }

      const { token, role, name } = result as AuthResponse;

      localStorage.setItem('token', token);
      setToken(token);

      const decoded: JwtPayload = jwtDecode(token);
      const currentUser: User = {
        id: 0,
        name: name || decoded.name,
        email: decoded.sub,
        phone: '',
        role: role || decoded.role,
      };

      setUser(currentUser);
      return currentUser;  // ← ON RETOURNE L’UTILISATEUR
    } catch (err) {
      const error = err as Error;
      throw new Error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData): Promise<void> => {
    setIsLoading(true);
    try {
      const res = await api.register(data);
      const result = (await res.json()) as AuthResponse | ErrorResponse;

      if (!res.ok) {
        const error = result as ErrorResponse;
        throw new Error(error.message || 'Erreur d’inscription');
      }

      const { token, role, name } = result as AuthResponse;

      localStorage.setItem('token', token);
      setToken(token);

      const decoded: JwtPayload = jwtDecode(token);
      const currentUser: User = {
        id: 0,
        name: name || decoded.name,
        email: decoded.sub,
        phone: '',
        role: role || decoded.role,
      };

      setUser(currentUser);
    } catch (err) {
      const error = err as Error;
      throw new Error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l’intérieur de AuthProvider');
  }
  return context;
};