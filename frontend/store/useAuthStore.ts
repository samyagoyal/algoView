import { create } from 'zustand';

interface User {
    id: string;
    email: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (user: User, token: string) => void;
    logout: () => void;
    checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    
    login: (user, token) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('algo_token', token);
        }
        set({ user, token, isAuthenticated: true });
    },
    
    logout: () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('algo_token');
        }
        set({ user: null, token: null, isAuthenticated: false });
    },
    
    checkAuth: async () => {
        if (typeof window === 'undefined') return;
        
        const token = localStorage.getItem('algo_token');
        if (!token) {
            set({ user: null, token: null, isAuthenticated: false });
            return;
        }
        
        try {
            const res = await fetch('http://localhost:3001/api/auth/me', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            if (res.ok) {
                const data = await res.json();
                set({ user: data.user, token, isAuthenticated: true });
            } else {
                localStorage.removeItem('algo_token');
                set({ user: null, token: null, isAuthenticated: false });
            }
        } catch (error) {
            console.error('Failed to verify token', error);
        }
    }
}));
