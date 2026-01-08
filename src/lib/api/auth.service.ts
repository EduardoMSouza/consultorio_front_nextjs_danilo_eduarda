// src/lib/api/auth.service.ts
import { api } from './axios-config';
import { LoginRequest, LoginResponse, RefreshTokenRequest, ChangePasswordRequest } from '@/types/auth.types';

class AuthService {
    async login(credentials: LoginRequest): Promise<LoginResponse> {
        const response = await api.post<LoginResponse>('/api/auth/login', credentials);
        return response.data;
    }

    async refreshToken(refreshToken: string): Promise<LoginResponse> {
        const response = await api.post<LoginResponse>('/api/auth/refresh', {
            refreshToken
        });
        return response.data;
    }

    async logout(): Promise<void> {
        try {
            await api.post('/api/auth/logout');
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
        }
    }

    async changePassword(request: ChangePasswordRequest): Promise<void> {
        await api.post('/api/auth/alterar-senha', request);
    }
}

export const authService = new AuthService();