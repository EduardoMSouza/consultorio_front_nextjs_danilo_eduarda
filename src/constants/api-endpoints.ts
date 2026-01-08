// src/constants/api-endpoints.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export const API_ENDPOINTS = {
    // Auth
    AUTH: {
        LOGIN: `${API_BASE_URL}/api/auth/login`,
        LOGOUT: `${API_BASE_URL}/api/auth/logout`,
        REFRESH_TOKEN: `${API_BASE_URL}/api/auth/refresh-token`,
        CHANGE_PASSWORD: `${API_BASE_URL}/api/auth/alterar-senha`,
    },

    // Dentistas
    DENTISTAS: {
        BASE: `${API_BASE_URL}/api/dentistas`,
        BY_ID: (id: number) => `${API_BASE_URL}/api/dentistas/${id}`,
        BY_CRO: (cro: string) => `${API_BASE_URL}/api/dentistas/cro/${cro}`,
        BUSCAR: `${API_BASE_URL}/api/dentistas/buscar`,
        ATIVOS: `${API_BASE_URL}/api/dentistas/ativos`,
        ATIVAR: (id: number) => `${API_BASE_URL}/api/dentistas/${id}/ativar`,
        INATIVAR: (id: number) => `${API_BASE_URL}/api/dentistas/${id}/inativar`,
        ESTATISTICAS: `${API_BASE_URL}/api/dentistas/estatisticas`,
        ESPECIALIDADES: `${API_BASE_URL}/api/dentistas/especialidades`,
        AUTOCOMPLETE: `${API_BASE_URL}/api/dentistas/autocomplete`,
    },

    // Pacientes
    PACIENTES: {
        BASE: `${API_BASE_URL}/api/pacientes`,
        BY_ID: (id: number) => `${API_BASE_URL}/api/pacientes/${id}`,
        BUSCAR: `${API_BASE_URL}/api/pacientes/buscar`,
        ATIVOS: `${API_BASE_URL}/api/pacientes/ativos`,
        ESTATISTICAS: `${API_BASE_URL}/api/pacientes/estatisticas`,
    },

    // Agendamentos
    AGENDAMENTOS: {
        BASE: `${API_BASE_URL}/api/agendamentos`,
        BY_ID: (id: number) => `${API_BASE_URL}/api/agendamentos/${id}`,
        BUSCAR: `${API_BASE_URL}/api/agendamentos/buscar`,
        HOJE: `${API_BASE_URL}/api/agendamentos/hoje`,
        POR_PERIODO: `${API_BASE_URL}/api/agendamentos/periodo`,
    },

    // Consultas
    CONSULTAS: {
        BASE: `${API_BASE_URL}/api/consultas`,
        BY_ID: (id: number) => `${API_BASE_URL}/api/consultas/${id}`,
    },

    // Prontuários
    PRONTUARIOS: {
        BASE: `${API_BASE_URL}/api/prontuarios`,
        BY_ID: (id: number) => `${API_BASE_URL}/api/prontuarios/${id}`,
    },

    // Financeiro
    FINANCEIRO: {
        BASE: `${API_BASE_URL}/api/financeiro`,
        RELATORIOS: `${API_BASE_URL}/api/financeiro/relatorios`,
    },
} as const;