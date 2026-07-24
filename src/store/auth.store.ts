import { create } from 'zustand';
import type { Usuario } from '@/lib/types';

interface AuthState {
  usuario: Usuario | null;
  token: string | null;
  isAuthenticated: boolean;
  setUsuario: (usuario: Usuario, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  usuario: null,
  token: null,
  isAuthenticated: false,
  setUsuario: (usuario, token) => {
    // Store token in cookie for server-side middleware
    if (typeof document !== 'undefined') {
      document.cookie = `pilsa_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    }
    set({ usuario, token, isAuthenticated: true });
  },
  logout: () => {
    if (typeof document !== 'undefined') {
      document.cookie = 'pilsa_token=; path=/; max-age=0';
    }
    set({ usuario: null, token: null, isAuthenticated: false });
  },
}));
