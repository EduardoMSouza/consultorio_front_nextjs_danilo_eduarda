// src/constants/app-config.ts

/**
 * Configurações gerais da aplicação
 */
export const APP_CONFIG = {
    // Informações básicas
    name: process.env.NEXT_PUBLIC_APP_NAME || 'Consultório Pro',
    version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
    description: 'Sistema completo de gestão para consultórios e clínicas médicas',

    // URLs
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',

    // Contato e Suporte
    contact: {
        email: 'suporte@consultorio.com',
        phone: '(11) 9999-9999',
        website: 'https://consultorio.com',
    },

    // Social Media
    social: {
        facebook: 'https://facebook.com/consultorio',
        instagram: 'https://instagram.com/consultorio',
        linkedin: 'https://linkedin.com/company/consultorio',
    },
} as const;

/**
 * Configurações de autenticação e segurança
 */
export const AUTH_CONFIG = {
    // Tempo de expiração do token em milissegundos (6 horas)
    tokenExpiration: 6 * 60 * 60 * 1000,

    // Tempo de expiração do refresh token em milissegundos (7 dias)
    refreshTokenExpiration: 7 * 24 * 60 * 60 * 1000,

    // Tempo para renovar o token automaticamente antes de expirar (5 minutos)
    refreshTokenBeforeExpiration: 5 * 60 * 1000,

    // Número máximo de tentativas de login
    maxLoginAttempts: 5,

    // Tempo de bloqueio após exceder tentativas (15 minutos)
    lockoutDuration: 15 * 60 * 1000,

    // Requisitos de senha
    passwordRequirements: {
        minLength: 6,
        maxLength: 50,
        requireUppercase: false,
        requireLowercase: false,
        requireNumbers: false,
        requireSpecialChars: false,
    },
} as const;

/**
 * Configurações de paginação
 */
export const PAGINATION_CONFIG = {
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
    maxPageSize: 100,
} as const;

/**
 * Configurações de tema
 */
export const THEME_CONFIG = {
    defaultTheme: 'system', // 'light' | 'dark' | 'system'
    storageKey: 'theme-preference',

    // Cores primárias
    colors: {
        primary: {
            light: '#10b981', // emerald-500
            dark: '#34d399',  // emerald-400
        },
        secondary: {
            light: '#14b8a6', // teal-500
            dark: '#2dd4bf',  // teal-400
        },
    },
} as const;

/**
 * Configurações de notificações
 */
export const NOTIFICATION_CONFIG = {
    // Tempo padrão de exibição em milissegundos
    defaultDuration: 5000,

    // Posição padrão
    defaultPosition: 'bottom-right' as const,

    // Ativar sons
    enableSounds: false,

    // Ativar notificações do navegador
    enableBrowserNotifications: false,
} as const;

/**
 * Configurações de upload de arquivos
 */
export const UPLOAD_CONFIG = {
    // Tamanho máximo de arquivo em bytes (5MB)
    maxFileSize: 5 * 1024 * 1024,

    // Tipos de arquivo aceitos
    acceptedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    acceptedDocumentTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],

    // Extensões aceitas
    acceptedImageExtensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
    acceptedDocumentExtensions: ['.pdf', '.doc', '.docx'],
} as const;

/**
 * Configurações de agendamento
 */
export const AGENDAMENTO_CONFIG = {
    // Horário de funcionamento
    horarioFuncionamento: {
        inicio: '08:00',
        fim: '18:00',
    },

    // Duração padrão de consulta em minutos
    duracaoPadraoConsulta: 30,

    // Intervalo mínimo entre consultas em minutos
    intervaloMinimoConsultas: 15,

    // Antecedência mínima para agendamento em horas
    antecedenciaMinimaAgendamento: 2,

    // Antecedência máxima para agendamento em dias
    antecedenciaMaximaAgendamento: 90,

    // Dias da semana de funcionamento
    diasFuncionamento: [1, 2, 3, 4, 5], // Segunda a Sexta

    // Cores dos status
    statusColors: {
        AGENDADO: '#3b82f6',    // blue-500
        CONFIRMADO: '#10b981',  // emerald-500
        EM_ATENDIMENTO: '#f59e0b', // amber-500
        CONCLUIDO: '#22c55e',   // green-500
        CANCELADO: '#ef4444',   // red-500
        FALTOU: '#6b7280',      // gray-500
    },
} as const;

/**
 * Configurações de consulta
 */
export const CONSULTA_CONFIG = {
    // Tipos de consulta
    tiposConsulta: [
        'Consulta',
        'Retorno',
        'Emergência',
        'Avaliação',
        'Procedimento',
        'Limpeza',
        'Exame',
    ],

    // Status de consulta
    statusConsulta: [
        'AGENDADO',
        'CONFIRMADO',
        'EM_ATENDIMENTO',
        'CONCLUIDO',
        'CANCELADO',
        'FALTOU',
    ],
} as const;

/**
 * Configurações de dentista
 */
export const DENTISTA_CONFIG = {
    // Especialidades disponíveis
    especialidades: [
        'Clínico Geral',
        'Ortodontia',
        'Periodontia',
        'Endodontia',
        'Implantodontia',
        'Odontopediatria',
        'Estética Dental',
        'Cirurgia Bucomaxilofacial',
        'Prótese Dentária',
        'Radiologia Odontológica',
    ],
} as const;

/**
 * Configurações de paciente
 */
export const PACIENTE_CONFIG = {
    // Tipos sanguíneos
    tiposSanguineos: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],

    // Gêneros
    generos: ['Masculino', 'Feminino', 'Outro', 'Prefiro não informar'],

    // Estados civis
    estadosCivis: ['Solteiro(a)', 'Casado(a)', 'Divorciado(a)', 'Viúvo(a)', 'União Estável'],
} as const;

/**
 * Configurações de financeiro
 */
export const FINANCEIRO_CONFIG = {
    // Moeda
    currency: 'BRL',
    currencySymbol: 'R$',

    // Formas de pagamento
    formasPagamento: [
        'Dinheiro',
        'Cartão de Crédito',
        'Cartão de Débito',
        'PIX',
        'Transferência Bancária',
        'Cheque',
        'Boleto',
    ],

    // Número de parcelas
    maxParcelas: 12,

    // Desconto máximo (%)
    descontoMaximo: 50,
} as const;

/**
 * Configurações de formatação
 */
export const FORMAT_CONFIG = {
    // Formato de data
    dateFormat: 'dd/MM/yyyy',

    // Formato de data e hora
    dateTimeFormat: 'dd/MM/yyyy HH:mm',

    // Formato de hora
    timeFormat: 'HH:mm',

    // Locale
    locale: 'pt-BR',

    // Timezone
    timezone: 'America/Sao_Paulo',
} as const;

/**
 * Configurações de validação
 */
export const VALIDATION_CONFIG = {
    // CPF
    cpf: {
        mask: '000.000.000-00',
        length: 11,
    },

    // Telefone
    telefone: {
        maskCelular: '(00) 00000-0000',
        maskFixo: '(00) 0000-0000',
        lengthCelular: 11,
        lengthFixo: 10,
    },

    // CEP
    cep: {
        mask: '00000-000',
        length: 8,
    },

    // CRO
    cro: {
        maxLength: 20,
    },

    // Email
    email: {
        maxLength: 100,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
} as const;

/**
 * Configurações de cache
 */
export const CACHE_CONFIG = {
    // Tempo de cache em milissegundos
    defaultCacheDuration: 5 * 60 * 1000, // 5 minutos

    // Cache de estatísticas
    estatisticasCacheDuration: 10 * 60 * 1000, // 10 minutos

    // Cache de autocomplete
    autocompleteCacheDuration: 15 * 60 * 1000, // 15 minutos
} as const;

/**
 * Configurações de busca
 */
export const SEARCH_CONFIG = {
    // Debounce time em milissegundos
    debounceTime: 500,

    // Número mínimo de caracteres para iniciar busca
    minCharacters: 2,

    // Número máximo de resultados de autocomplete
    maxAutocompleteResults: 10,
} as const;

/**
 * Configurações de relatórios
 */
export const RELATORIO_CONFIG = {
    // Formatos de exportação disponíveis
    formatosExportacao: ['PDF', 'Excel', 'CSV'],

    // Períodos pré-definidos
    periodosPredefinidos: [
        { label: 'Hoje', value: 'today' },
        { label: 'Ontem', value: 'yesterday' },
        { label: 'Últimos 7 dias', value: 'last7days' },
        { label: 'Últimos 30 dias', value: 'last30days' },
        { label: 'Este mês', value: 'thisMonth' },
        { label: 'Mês passado', value: 'lastMonth' },
        { label: 'Este ano', value: 'thisYear' },
        { label: 'Ano passado', value: 'lastYear' },
        { label: 'Personalizado', value: 'custom' },
    ],
} as const;

/**
 * Configurações de desenvolvimento
 */
export const DEV_CONFIG = {
    // Ativar logs de debug
    enableDebugLogs: process.env.NODE_ENV === 'development',

    // Ativar Redux DevTools
    enableReduxDevTools: process.env.NODE_ENV === 'development',

    // Ativar React Query DevTools
    enableReactQueryDevTools: process.env.NODE_ENV === 'development',

    // Mostrar versão no footer
    showVersion: true,
} as const;

/**
 * Configurações de acessibilidade
 */
export const A11Y_CONFIG = {
    // Ativar modo de alto contraste
    enableHighContrast: false,

    // Tamanho de fonte padrão
    defaultFontSize: 16,

    // Ativar leitor de tela
    enableScreenReader: false,

    // Ativar navegação por teclado
    enableKeyboardNavigation: true,
} as const;

/**
 * Configurações de performance
 */
export const PERFORMANCE_CONFIG = {
    // Ativar lazy loading de imagens
    enableImageLazyLoading: true,

    // Ativar code splitting
    enableCodeSplitting: true,

    // Ativar service worker (PWA)
    enableServiceWorker: false,

    // Número de requisições simultâneas
    maxConcurrentRequests: 6,
} as const;

/**
 * Feature flags - Controle de funcionalidades
 */
export const FEATURE_FLAGS = {
    // Funcionalidades principais
    enableAgendamento: true,
    enableConsultas: true,
    enableProntuarios: true,
    enableFinanceiro: true,
    enableRelatorios: true,

    // Funcionalidades experimentais
    enableWhatsappIntegration: false,
    enableEmailNotifications: false,
    enableSmsNotifications: false,
    enableTelehealth: false,
    enablePrescricaoDigital: false,

    // Integrações
    enableGoogleCalendar: false,
    enablePaymentGateway: false,
} as const;

/**
 * Configurações de log
 */
export const LOG_CONFIG = {
    // Nível de log
    level: process.env.NODE_ENV === 'development' ? 'debug' : 'error',

    // Ativar log de API
    enableApiLogs: process.env.NODE_ENV === 'development',

    // Ativar log de erros
    enableErrorLogs: true,

    // Ativar log de performance
    enablePerformanceLogs: process.env.NODE_ENV === 'development',
} as const;

/**
 * Exportação consolidada de todas as configurações
 */
export const CONFIG = {
    app: APP_CONFIG,
    auth: AUTH_CONFIG,
    pagination: PAGINATION_CONFIG,
    theme: THEME_CONFIG,
    notification: NOTIFICATION_CONFIG,
    upload: UPLOAD_CONFIG,
    agendamento: AGENDAMENTO_CONFIG,
    consulta: CONSULTA_CONFIG,
    dentista: DENTISTA_CONFIG,
    paciente: PACIENTE_CONFIG,
    financeiro: FINANCEIRO_CONFIG,
    format: FORMAT_CONFIG,
    validation: VALIDATION_CONFIG,
    cache: CACHE_CONFIG,
    search: SEARCH_CONFIG,
    relatorio: RELATORIO_CONFIG,
    dev: DEV_CONFIG,
    a11y: A11Y_CONFIG,
    performance: PERFORMANCE_CONFIG,
    features: FEATURE_FLAGS,
    log: LOG_CONFIG,
} as const;

// Type helper para acessar configurações com type safety
export type AppConfig = typeof CONFIG;