import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthUser } from '../types/auth';

export const DEMO_USERS: Record<string, AuthUser> = {
  'admin@platform.com': {
    id: 'usr-super',
    name: 'Super Admin',
    email: 'admin@platform.com',
    role: 'SUPER_ADMIN',
    token: 'jwt-super-admin-tok-001'
  },
  'owner@zaikajung.com': {
    id: 'usr-owner-1',
    name: 'Naseer Ahmed (Owner)',
    email: 'owner@zaikajung.com',
    role: 'RESTAURANT_ADMIN',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung Cafe & Restaurant',
    token: 'jwt-owner-tok-002'
  },
  'manager@zaikajung.com': {
    id: 'usr-mgr-1',
    name: 'Tariq Khan (Manager)',
    email: 'manager@zaikajung.com',
    role: 'MANAGER',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung Cafe & Restaurant',
    token: 'jwt-mgr-tok-003'
  },
  'cashier@zaikajung.com': {
    id: 'usr-csh-1',
    name: 'Imran (Cashier POS)',
    email: 'cashier@zaikajung.com',
    role: 'CASHIER',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung Cafe & Restaurant',
    token: 'jwt-csh-tok-004'
  },
  'waiter@zaikajung.com': {
    id: 'usr-wtr-1',
    name: 'Sameer (Floor Captain)',
    email: 'waiter@zaikajung.com',
    role: 'WAITER',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung Cafe & Restaurant',
    token: 'jwt-wtr-tok-005'
  },
  'kitchen@zaikajung.com': {
    id: 'usr-kit-1',
    name: 'Chef Farhan (Head Chef)',
    email: 'kitchen@zaikajung.com',
    role: 'KITCHEN',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung Cafe & Restaurant',
    token: 'jwt-kit-tok-006'
  }
};

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, passOrPin: string) => Promise<{ success: boolean; role?: AuthUser['role']; error?: string }>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // Default to restaurant owner authenticated for quick operational testing
      user: DEMO_USERS['owner@zaikajung.com'],
      isAuthenticated: true,

      login: async (email, passOrPin) => {
        // Simulate real API latency
        await new Promise((res) => setTimeout(res, 400));

        const cleanEmail = email.trim().toLowerCase();
        const matched = DEMO_USERS[cleanEmail];

        if (matched) {
          set({ user: matched, isAuthenticated: true });
          return { success: true, role: matched.role };
        }

        // Generic fallback for custom created accounts
        if (cleanEmail.includes('admin') || cleanEmail.includes('owner')) {
          const customOwner: AuthUser = {
            id: `usr-${Date.now()}`,
            name: email.split('@')[0],
            email: cleanEmail,
            role: 'RESTAURANT_ADMIN',
            restaurantId: 'rest-001',
            restaurantName: 'Zaika Jung Cafe & Restaurant',
            token: `jwt-custom-${Date.now()}`
          };
          set({ user: customOwner, isAuthenticated: true });
          return { success: true, role: 'RESTAURANT_ADMIN' };
        }

        return { success: false, error: 'Invalid email or credentials. Please check your assigned login details.' };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'zaika-jung-auth-session',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
);
