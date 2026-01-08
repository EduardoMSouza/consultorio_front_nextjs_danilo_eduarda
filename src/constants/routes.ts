// src/constants/routes.ts
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',

    DASHBOARD: '/Dashboard',

    DENTISTAS: '/dentistas',
    DENTISTAS_NOVO: '/dentistas/novo',
    DENTISTAS_DETALHES: (id: number) => `/dentistas/${id}`,
    DENTISTAS_EDITAR: (id: number) => `/dentistas/${id}/edit`,

    PACIENTES: '/pacientes',
    PACIENTES_NOVO: '/pacientes/novo',
    PACIENTES_DETALHES: (id: number) => `/pacientes/${id}`,
    PACIENTES_EDITAR: (id: number) => `/pacientes/${id}/edit`,

    AGENDAMENTOS: '/agendamentos',
    AGENDAMENTOS_NOVO: '/agendamentos/novo',

    CONSULTAS: '/consultas',
    CONSULTAS_DETALHES: (id: number) => `/consultas/${id}`,

    PRONTUARIOS: '/prontuarios',
    PRONTUARIOS_DETALHES: (id: number) => `/prontuarios/${id}`,

    FINANCEIRO: '/financeiro',
    RELATORIOS: '/relatorios',
    CONFIGURACOES: '/configuracoes',
} as const;

export const PUBLIC_ROUTES = [
    ROUTES.LOGIN,
    ROUTES.REGISTER,
    ROUTES.FORGOT_PASSWORD,
];