// components/layout/Topbar.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { Sun, Moon, User, LogOut, Settings, Bell } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { gsap } from 'gsap';
import {useAuthStore} from "@/lib/stores/auth-store";

export default function Topbar() {
    const { user, logout } = useAuthStore();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [notifications] = useState(3);

    const headerRef = useRef<HTMLElement>(null);
    const actionsRef = useRef<HTMLDivElement>(null);
    const themeIconRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const ctx = gsap.context(() => {
            gsap.set(actionsRef.current, {
                opacity: 0,
                x: 20
            });

            gsap.to(actionsRef.current, {
                opacity: 1,
                x: 0,
                duration: 0.6,
                ease: 'power2.out'
            });

        }, headerRef);

        return () => ctx.revert();
    }, [mounted]);

    const handleThemeChange = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);

        if (themeIconRef.current) {
            gsap.to(themeIconRef.current, {
                rotation: 360,
                duration: 0.5,
                ease: 'back.out(1.7)'
            });
        }
    };

    if (!mounted) {
        return (
            <header className="h-16 border-b border-border/40 bg-background/95 backdrop-blur-md">
                <div className="flex h-full items-center px-6" />
            </header>
        );
    }

    return (
        <header
            ref={headerRef}
            className="h-16 border-b border-border/40 bg-background/95 backdrop-blur-md sticky top-0 z-30"
        >
            <div className="flex h-full items-center justify-between px-6">
                {/* Page Title - pode ser dinâmico depois */}
                <div>
                    <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
                </div>

                {/* Right Actions */}
                <div ref={actionsRef} className="flex items-center gap-2">
                    {/* Notifications */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="relative h-9 w-9 hover:bg-accent transition-base rounded-lg"
                            >
                                <Bell className="h-4 w-4" />
                                {notifications > 0 && (
                                    <Badge
                                        className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0 text-[10px] bg-destructive hover:bg-destructive border-2 border-background animate-pulse"
                                    >
                                        {notifications}
                                    </Badge>
                                )}
                                <span className="sr-only">Notificações</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-80">
                            <DropdownMenuLabel>
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-semibold">Notificações</p>
                                    <p className="text-xs text-muted-foreground">
                                        Você tem {notifications} novas notificações
                                    </p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <div className="max-h-60 overflow-y-auto">
                                <DropdownMenuItem className="cursor-pointer p-3 focus:bg-accent/50">
                                    <div className="flex items-start gap-3 w-full">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                            <Bell className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="flex-1 space-y-1 min-w-0">
                                            <p className="text-sm font-medium">Nova consulta agendada</p>
                                            <p className="text-xs text-muted-foreground line-clamp-2">
                                                João Silva marcou uma consulta para amanhã às 14:00
                                            </p>
                                            <p className="text-xs text-muted-foreground">Há 2 minutos</p>
                                        </div>
                                    </div>
                                </DropdownMenuItem>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Theme Toggle */}
                    <Button
                        ref={themeIconRef}
                        variant="ghost"
                        size="icon"
                        onClick={handleThemeChange}
                        className="h-9 w-9 hover:bg-accent transition-base rounded-lg"
                    >
                        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" />
                        <span className="sr-only">Alternar tema</span>
                    </Button>

                    {/* User Profile */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                className="h-9 gap-2 px-2 hover:bg-accent transition-base rounded-lg"
                            >
                                <Avatar className="h-7 w-7 ring-2 ring-background hover:ring-primary/30 transition-all">
                                    <AvatarImage alt={user?.nome} />
                                    <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white text-xs font-semibold">
                                        {user?.nome?.charAt(0).toUpperCase() || 'A'}
                                    </AvatarFallback>
                                </Avatar>
                                <span className="hidden md:inline-block text-sm font-medium">
                                    {user?.nome?.split(' ')[0] || 'Admin'}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align="end"
                            className="w-56 glass-card border-border"
                        >
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col gap-1.5">
                                    <p className="text-sm font-semibold">{user?.nome || 'Administrador'}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {user?.email || 'admin@consultorio.com'}
                                    </p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="cursor-pointer focus:bg-accent/50">
                                <User className="mr-2 h-4 w-4" />
                                <span>Meu Perfil</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer focus:bg-accent/50">
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Configurações</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={logout}
                                className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer"
                            >
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Sair</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}