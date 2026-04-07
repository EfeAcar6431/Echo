import { create } from 'zustand';
import { User } from '../types';
import { CURRENT_USER } from '../constants/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => void;
  signup: (username: string, email: string, password: string) => void;
  logout: () => void;
  skipAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: (_email: string, _password: string) => {
    set({ isLoading: true });
    setTimeout(() => {
      set({ user: CURRENT_USER, isAuthenticated: true, isLoading: false });
    }, 800);
  },

  signup: (_username: string, _email: string, _password: string) => {
    set({ isLoading: true });
    setTimeout(() => {
      set({ user: CURRENT_USER, isAuthenticated: true, isLoading: false });
    }, 800);
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  skipAuth: () => {
    set({ user: CURRENT_USER, isAuthenticated: true });
  },
}));
