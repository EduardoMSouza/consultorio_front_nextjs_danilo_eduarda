// src/lib/stores/auth-store.ts (atualizado)
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '@/lib/api/auth.service';
import { AuthState, LoginRequest } from '@/types/auth.types';
import { setCookie, deleteCookie, clearAuthCookies, COOKIE_KEYS } from '@/lib/utils/cookies';

interface AuthActions {
    login: (credentials: LoginRequest) => Promise<void>;
    logout: () => Promise<void>;
    refreshAccessToken: () => Promise<void>;
    checkAuth: () => void;
    clearError: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            login: async (credentials: LoginRequest) => {
                set({ isLoading: true, error: null });

                try {
                    const response = await authService.login(credentials);

                    if (!response.accessToken || !response.user) {
                        throw new Error('Resposta inválida do servidor');
                    }

                    // Salvar tokens no localStorage
                    if (typeof window !== 'undefined') {
                        localStorage.setItem('accessToken', response.accessToken);
                        localStorage.setItem('refreshToken', response.refreshToken);

                        // Salvar também em cookies para o middleware
                        setCookie(COOKIE_KEYS.ACCESS_TOKEN, response.accessToken, 7);
                        setCookie(COOKIE_KEYS.REFRESH_TOKEN, response.refreshToken, 7);
                    }

                    set({
                        user: response.user,
                        accessToken: response.accessToken,
                        refreshToken: response.refreshToken,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (error: any) {
                    const errorMessage =
                        error.response?.data?.message ||
                        error.message ||
                        'Erro ao fazer login';

                    set({
                        user: null,
                        accessToken: null,
                        refreshToken: null,
                        isAuthenticated: false,
                        isLoading: false,
                        error: errorMessage,
                    });

                    throw new Error(errorMessage);
                }
            },

            logout: async () => {
                try {
                    await authService.logout();
                } catch (error) {
                    console.error('Erro ao fazer logout:', error);
                } finally {
                    // Limpar localStorage
                    if (typeof window !== 'undefined') {
                        localStorage.removeItem('accessToken');
                        localStorage.removeItem('refreshToken');

                        // Limpar cookies
                        clearAuthCookies();
                    }

                    set({
                        user: null,
                        accessToken: null,
                        refreshToken: null,
                        isAuthenticated: false,
                        error: null,
                    });
                }
            },

            refreshAccessToken: async () => {
                const { refreshToken } = get();

                if (!refreshToken) {
                    get().logout();
                    return;
                }

                try {
                    const response = await authService.refreshToken(refreshToken);

                    // Salvar novos tokens
                    if (typeof window !== 'undefined') {
                        localStorage.setItem('accessToken', response.accessToken);
                        localStorage.setItem('refreshToken', response.refreshToken);

                        // Atualizar cookies
                        setCookie(COOKIE_KEYS.ACCESS_TOKEN, response.accessToken, 7);
                        setCookie(COOKIE_KEYS.REFRESH_TOKEN, response.refreshToken, 7);
                    }

                    set({
                        accessToken: response.accessToken,
                        refreshToken: response.refreshToken,
                        user: response.user,
                        isAuthenticated: true,
                    });
                } catch (error) {
                    console.error('Erro ao renovar token:', error);
                    get().logout();
                }
            },

            checkAuth: () => {
                if (typeof window === 'undefined') return;

                const accessToken = localStorage.getItem('accessToken');
                const refreshToken = localStorage.getItem('refreshToken');
                const state = get();

                if (!accessToken || !refreshToken) {
                    if (state.isAuthenticated) {
                        get().logout();
                    }
                    return;
                }

                if (accessToken.split('.').length !== 3) {
                    get().logout();
                    return;
                }

                if (accessToken && !state.isAuthenticated) {
                    try {
                        const payload = JSON.parse(atob(accessToken.split('.')[1]));

                        if (payload.exp && payload.exp * 1000 < Date.now()) {
                            get().refreshAccessToken();
                            return;
                        }

                        // Sincronizar cookies
                        setCookie(COOKIE_KEYS.ACCESS_TOKEN, accessToken, 7);
                        setCookie(COOKIE_KEYS.REFRESH_TOKEN, refreshToken, 7);

                        set({
                            accessToken,
                            refreshToken,
                            isAuthenticated: true,
                        });
                    } catch (error) {
                        console.error('Erro ao verificar token:', error);
                        get().logout();
                    }
                }

                if (state.isAuthenticated && accessToken) {
                    try {
                        const payload = JSON.parse(atob(accessToken.split('.')[1]));
                        const now = Date.now();
                        const expiration = payload.exp * 1000;

                        if (expiration - now < 5 * 60 * 1000) {
                            get().refreshAccessToken();
                        }
                    } catch (error) {
                        console.error('Erro ao verificar expiração:', error);
                    }
                }
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                refreshToken: state.refreshToken,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);