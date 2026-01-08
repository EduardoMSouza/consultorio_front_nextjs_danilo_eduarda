// src/types/index.ts
export * from './auth.types';
export * from './dentista.types';


export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PageResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

export interface PageParams {
    page?: number;
    size?: number;
    sort?: string;
    direction?: 'ASC' | 'DESC';
}