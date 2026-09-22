// ============================================
// AUTH STORE — Zustand con persist + SecureStore
// ============================================
import axios from 'axios';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthUser, LoginCredentials, RegisterData } from '../types';
import { saveTokens, clearTokens, getRefreshToken } from '../services/tokenService';
import * as authService from '../services/authService';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshTokens: () => Promise<void>;
  clearError: () => void;
}

const buildUserFromResponse = (response: {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}): AuthUser => ({
  id: response.id,
  username: response.username,
  email: response.email,
  firstName: response.firstName,
  lastName: response.lastName,
  image: response.image,
  role: response.id % 2 === 0 ? 'admin' : 'customer',
  servicePlan: response.id % 3 === 0 ? 'Plan Jardín Premium' : 'Plan Mantenimiento Verde',
  clientsManaged: 8 + (response.id % 5),
  assignedJobs: 3 + (response.id % 4),
  scheduleCount: 4 + (response.id % 6),
});

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.login(credentials);
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });

          set({
            user: buildUserFromResponse(response),
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err) {
          const message = axios.isAxiosError(err)
            ? err.response?.data?.message ?? 'Credenciales inválidas'
            : 'No se pudo iniciar sesión';

          set({ error: message, isLoading: false });
          throw err;
        }
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.register(data);
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });

          set({
            user: buildUserFromResponse(response),
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err) {
          const message = axios.isAxiosError(err)
            ? err.response?.data?.message ?? 'No se pudo crear la cuenta'
            : 'No se pudo crear la cuenta';

          set({ error: message, isLoading: false });
          throw err;
        }
      },

      logout: async () => {
        await clearTokens();
        set({ user: null, isAuthenticated: false, error: null, isLoading: false });
      },

      refreshTokens: async () => {
        const refreshToken = await getRefreshToken();

        if (!refreshToken) {
          await get().logout();
          return;
        }

        try {
          const newTokens = await authService.refreshTokens(refreshToken);
          await saveTokens({
            accessToken: newTokens.accessToken,
            refreshToken: newTokens.refreshToken,
          });
        } catch {
          await get().logout();
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
