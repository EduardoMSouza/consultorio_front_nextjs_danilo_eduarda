// src/types/auth.types.ts
export interface UserResponse {
    id: number;
    nome: string;
    email: string;
    username: string;
    role: string;
    ativo: boolean;
}

export interface LoginRequest {
    login: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    tokenType: string;
    user: UserResponse;
}

export interface RefreshTokenRequest {
    refreshToken: string;
}

export interface ChangePasswordRequest {
    senhaAtual: string;
    novaSenha: string;
    confirmacaoSenha: string;
}

export interface AuthState {
    user: UserResponse | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}