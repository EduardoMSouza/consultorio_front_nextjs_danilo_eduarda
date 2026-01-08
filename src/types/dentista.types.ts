// src/types/dentista.types.ts
export interface Dentista {
    id: number;
    nome: string;
    cro: string;
    especialidade: string;
    telefone: string;
    email: string;
    ativo: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface DentistaRequest {
    nome: string;
    cro: string;
    especialidade: string;
    telefone?: string;
    email?: string;
    ativo?: boolean;
}

export interface DentistaResponse extends Dentista {}

export interface DentistaFilters {
    termo?: string;
    especialidade?: string;
    ativo?: boolean;
}

export interface DentistaEstatisticas {
    total: number;
    ativos: number;
    inativos: number;
    porEspecialidade: Record<string, number>;
}