// src/constants/navigation.ts
import {
    Home,
    Calendar,
    Users,
    Stethoscope,
    FileText,
    BarChart3,
    CreditCard,
    Settings,
    User,
} from 'lucide-react';

export const NAV_ITEMS = [
    {
        title: 'Dashboard',
        href: '/Dashboard',
        icon: Home,
        badge: null,
    },
    {
        title: 'Agenda',
        href: '/agendamentos',
        icon: Calendar,
        badge: null,
    },
    {
        title: 'Pacientes',
        href: '/pacientes',
        icon: Users,
        badge: null,
    },
    {
        title: 'Dentistas',
        href: '/dentistas',
        icon: Stethoscope,
        badge: null,
    },
    {
        title: 'Consultas',
        href: '/consultas',
        icon: FileText,
        badge: null,
    },
    {
        title: 'Prontuários',
        href: '/prontuarios',
        icon: FileText,
        badge: null,
    },
    {
        title: 'Relatórios',
        href: '/relatorios',
        icon: BarChart3,
        badge: null,
    },
    {
        title: 'Financeiro',
        href: '/financeiro',
        icon: CreditCard,
        badge: null,
    },
] as const;

export const SETTINGS_ITEMS = [
    {
        title: 'Perfil',
        href: '/perfil',
        icon: User
    },
    {
        title: 'Configurações',
        href: '/configuracoes',
        icon: Settings
    },
] as const;