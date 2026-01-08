// src/lib/api/axios-config.ts
import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { API_ENDPOINTS } from '@/constants/api-endpoints';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

let isRefreshing = false;
let failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve();
        }
    });

    failedQueue = [];
};

// Request interceptor
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Não adicionar token para endpoints públicos de auth
        const publicEndpoints = ['/api/auth/login', '/api/auth/refresh'];
        const isPublicEndpoint = publicEndpoints.some(endpoint => config.url?.includes(endpoint));

        if (isPublicEndpoint) {
            return config;
        }

        // Adicionar token nas outras requisições
        if (typeof window !== 'undefined') {
            const accessToken = localStorage.getItem('accessToken');

            if (accessToken && accessToken.split('.').length === 3) {
                config.headers.Authorization = `Bearer ${accessToken}`;
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest: any = error.config;

        // Se for erro 401 e não for uma tentativa de refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
            // Se falhar no endpoint de refresh, fazer logout
            if (originalRequest.url?.includes('/api/auth/refresh')) {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');

                    // Redirecionar para login
                    window.location.href = '/login';
                }
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            // Se já está refreshing, adicionar à fila
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(() => api(originalRequest))
                    .catch(err => Promise.reject(err));
            }

            isRefreshing = true;

            return new Promise((resolve, reject) => {
                const refreshToken = localStorage.getItem('refreshToken');

                if (!refreshToken) {
                    isRefreshing = false;
                    processQueue(error);

                    if (typeof window !== 'undefined') {
                        localStorage.removeItem('accessToken');
                        window.location.href = '/login';
                    }

                    reject(error);
                    return;
                }

                // Tentar renovar o token
                api.post('/api/auth/refresh', { refreshToken })
                    .then((response) => {
                        const { accessToken, refreshToken: newRefreshToken } = response.data;

                        // Salvar novos tokens
                        localStorage.setItem('accessToken', accessToken);
                        localStorage.setItem('refreshToken', newRefreshToken);

                        // Atualizar o header da requisição original
                        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

                        isRefreshing = false;
                        processQueue();

                        resolve(api(originalRequest));
                    })
                    .catch((err) => {
                        isRefreshing = false;
                        processQueue(err);

                        if (typeof window !== 'undefined') {
                            localStorage.removeItem('accessToken');
                            localStorage.removeItem('refreshToken');
                            window.location.href = '/login';
                        }

                        reject(err);
                    });
            });
        }

        return Promise.reject(error);
    }
);