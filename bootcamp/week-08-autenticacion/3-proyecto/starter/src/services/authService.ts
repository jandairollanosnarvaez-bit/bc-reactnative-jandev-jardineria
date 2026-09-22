// ============================================
// AUTH SERVICE — Llamadas a la API de autenticación
// ============================================
import axios from 'axios';
import type { AuthResponse, LoginCredentials, RefreshResponse, RegisterData } from '../types';
import { api } from './api';

const BASE_URL = 'https://dummyjson.com';

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(`${BASE_URL}/auth/login`, {
    username: credentials.username,
    password: credentials.password,
    expiresInMins: 30,
  });

  return data;
}

/**
 * Registra un nuevo usuario.
 * dummyjson.com no expone un endpoint real de registro,
 * por eso simulamos la creación de la cuenta para la práctica.
 */
export async function register(data: RegisterData): Promise<AuthResponse> {
  await new Promise((resolve) => setTimeout(resolve, 700));

  const mockId = Math.floor(Math.random() * 1000) + 100;
  const firstName = data.firstName ?? data.username;
  const lastName = data.lastName ?? 'Jardín';

  return {
    id: mockId,
    username: data.username,
    email: data.email,
    firstName,
    lastName,
    image: '',
    accessToken: `mock-access-token-${mockId}`,
    refreshToken: `mock-refresh-token-${mockId}`,
  };
}

/**
 * Renueva el access token usando el refresh token.
 */
export async function refreshTokens(refreshToken: string): Promise<RefreshResponse> {
  const { data } = await axios.post<RefreshResponse>(`${BASE_URL}/auth/refresh`, {
    refreshToken,
    expiresInMins: 30,
  });

  return data;
}

/**
 * Obtiene el perfil del usuario autenticado.
 * Ya implementado para que veas el interceptor de auth en acción.
 */
export async function getProfile(): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>(`${BASE_URL}/auth/me`);
  return data;
}
