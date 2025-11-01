import { create } from 'zustand';
import type { User } from '@shared/schema';
import { localStorageService } from '@/lib/localStorage';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: (user: User) => {
    localStorageService.setCurrentUser(user);
    set({ user, isAuthenticated: true });
  },
  
  logout: () => {
    localStorageService.setCurrentUser(null);
    set({ user: null, isAuthenticated: false });
  },
  
  initialize: () => {
    const user = localStorageService.getCurrentUser();
    if (user) {
      set({ user, isAuthenticated: true });
    }
  },
}));
