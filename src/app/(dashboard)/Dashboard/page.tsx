// src/app/(Dashboard)/Dashboard/page.tsx
'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
    Users,
    UserCheck,
    UserX,
    Layers,
    ArrowUpRight,
    Calendar,
    FileText,
    Settings,
    Stethoscope
} from 'lucide-react';
import { useAuthStore } from '@/lib/stores/auth-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { gsap } from 'gsap';

export default function DashboardPage() {
    const router = useRouter();
    const { user, isAuthenticated, checkAuth, isLoading } = useAuthStore();

    const headerRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const actionsRef = useRef<HTMLDivElement>(null);
    const userInfoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, isLoading, router]);

    useEffect(() => {
        if (!user) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(headerRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.6,
                ease: 'power2.out'
            })
                .from(statsRef.current?.children || [], {
                    opacity: 0,
                    y: 30,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'power2.out'
                }, '-=0.3')
                .from(actionsRef.current, {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                    ease: 'power2.out'
                }, '-=0.2')
                .from(userInfoRef.current, {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                    ease: 'power2.out'
                }, '-=0.2');
        });

        return () => ctx.revert();
    }, [user]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-muted-foreground">Carregando...</p>
                </div>
            </div>
        );
    }

    const stats = [
        {
            label: 'Consultas Hoje',
            value: '12',
            icon: Calendar,
            color: 'text-emerald-600 dark:text-emerald-400',
            bg: 'bg-emerald-50 dark:bg-emerald-950'
        },
        {
            label: 'Pacientes',
            value: '248',
            icon: Users,
            color: 'text-teal-600 dark:text-teal-400',
            bg: 'bg-teal-50 dark:bg-teal-950'
        },
        {
            label: 'Pendentes',
            value: '5',
            icon: UserX,
            color: 'text-amber-600 dark:text-amber-400',
            bg: 'bg-amber-50 dark:bg-amber-950'
        },
        {
            label: 'Taxa de Ocupação',
            value: '87%',
            icon: UserCheck,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-950'
        },
    ];

    const menuItems = [
        { label: 'Agenda', icon: Calendar, href: '/agendamentos' },
        { label: 'Pacientes', icon: Users, href: '/pacientes' },
        { label: 'Dentistas', icon: Stethoscope, href: '/dentistas' },
        { label: 'Prontuários', icon: FileText, href: '/prontuarios' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Welcome Section */}
            <div ref={headerRef}>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                    Olá, {user.nome.split(' ')[0]}! 👋
                </h1>
                <p className="text-muted-foreground">
                    Aqui está o resumo do seu dia
                </p>
            </div>

            {/* Stats Grid */}
            <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <Card key={stat.label} className="card-hover">
                        <CardContent className="pt-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card ref={actionsRef}>
                <CardHeader>
                    <CardTitle>Acesso Rápido</CardTitle>
                    <CardDescription>Navegue pelas principais funcionalidades</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {menuItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => router.push(item.href)}
                                className="flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-accent hover:border-primary/30 transition-all duration-200 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {item.label}
                </span>
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* User Info Card */}
            <Card ref={userInfoRef}>
                <CardHeader>
                    <CardTitle>Informações da Conta</CardTitle>
                    <CardDescription>Detalhes do seu perfil</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Nome</p>
                            <p className="text-foreground font-medium">{user.nome}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Email</p>
                            <p className="text-foreground font-medium">{user.email}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Usuário</p>
                            <p className="text-foreground font-medium">{user.username}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Função</p>
                            <Badge className="badge-emerald">
                                {user.role}
                            </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}