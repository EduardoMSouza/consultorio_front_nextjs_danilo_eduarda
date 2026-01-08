// components/layout/Sidebar.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    BarChart3,
    Calendar,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    FileText,
    Home,
    LogOut,
    Menu,
    Settings,
    Stethoscope,
    User,
    Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { gsap } from 'gsap';
import {useAuthStore} from "@/lib/stores/auth-store";

const navItems = [
    { title: 'Dashboard', href: '/Dashboard', icon: Home, badge: null },
    { title: 'Agenda', href: '/Agendamentos', icon: Calendar, badge: null },
    { title: 'Pacientes', href: '/Pacientes', icon: Users, badge: null },
    { title: 'Consultas', href: '/consultas', icon: Stethoscope, badge: null },
    { title: 'Prontuários', href: '/prontuarios', icon: FileText, badge: null },
    { title: 'Dentistas', href: '/Dentistas', icon: Users, badge: null },
];

const settingsItems = [
    { title: 'Perfil', href: '/perfil', icon: User },
    { title: 'Configurações', href: '/configuracoes', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuthStore();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const sidebarRef = useRef<HTMLElement>(null);
    const navItemsRef = useRef<HTMLDivElement>(null);
    const settingsItemsRef = useRef<HTMLDivElement>(null);
    const userProfileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sidebarRef.current) return;

        const ctx = gsap.context(() => {
            const navLinks = navItemsRef.current?.querySelectorAll('a');
            const settingsLinks = settingsItemsRef.current?.querySelectorAll('a');

            gsap.set([navLinks, settingsLinks, userProfileRef.current], {
                opacity: 0,
                x: -20
            });

            const tl = gsap.timeline();

            tl.to(navLinks, {
                opacity: 1,
                x: 0,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.out'
            })
                .to(settingsLinks, {
                    opacity: 1,
                    x: 0,
                    duration: 0.4,
                    stagger: 0.05,
                    ease: 'power2.out'
                }, '-=0.2')
                .to(userProfileRef.current, {
                    opacity: 1,
                    x: 0,
                    duration: 0.4,
                    ease: 'power2.out'
                }, '-=0.2');
        }, sidebarRef);

        return () => ctx.revert();
    }, []);

    const handleCollapse = () => {
        const newCollapsed = !collapsed;
        setCollapsed(newCollapsed);

        if (sidebarRef.current) {
            gsap.to(sidebarRef.current, {
                width: newCollapsed ? '5rem' : '16rem',
                duration: 0.3,
                ease: 'power2.inOut'
            });
        }
    };

    const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center h-16 px-4 border-b border-border/50 shrink-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/20">
                    <Stethoscope className="w-6 h-6 text-white" />
                </div>
                {(!collapsed || isMobile) && (
                    <div className="ml-3 overflow-hidden">
                        <h2 className="text-base font-bold text-foreground">Consultório Pro</h2>
                        <p className="text-xs text-muted-foreground">Sistema Médico</p>
                    </div>
                )}
            </div>

            {/* Scrollable Content */}
            <ScrollArea className="flex-1 py-4">
                {/* Navegação Principal */}
                <div className="px-3 mb-6">
                    <h3 className={`mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider transition-opacity ${collapsed && !isMobile ? 'opacity-0 h-0' : 'px-3'}`}>
                        Navegação
                    </h3>
                    <nav ref={navItemsRef} className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || pathname?.startsWith(item.href);
                            const LinkContent = (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className={`flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                                        isActive
                                            ? 'bg-primary/10 text-primary shadow-sm'
                                            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                    }`}
                                    onClick={() => isMobile && setMobileOpen(false)}
                                >
                                    {isActive && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                                    )}
                                    <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'ml-2' : ''}`} />
                                    {(!collapsed || isMobile) && (
                                        <>
                                            <span className="ml-3 font-medium text-sm">{item.title}</span>
                                            {item.badge && (
                                                <Badge
                                                    variant="secondary"
                                                    className="ml-auto badge-emerald text-xs"
                                                >
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </>
                                    )}
                                </Link>
                            );

                            return collapsed && !isMobile ? (
                                <TooltipProvider key={item.title} delayDuration={300}>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            {LinkContent}
                                        </TooltipTrigger>
                                        <TooltipContent side="right" className="flex items-center gap-2">
                                            <p>{item.title}</p>
                                            {item.badge && (
                                                <Badge variant="secondary" className="badge-emerald text-xs">
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            ) : LinkContent;
                        })}
                    </nav>
                </div>

                <Separator className="mx-3 mb-6" />

                {/* Configurações */}
                <div className="px-3">
                    <h3 className={`mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider transition-opacity ${collapsed && !isMobile ? 'opacity-0 h-0' : 'px-3'}`}>
                        Configurações
                    </h3>
                    <nav ref={settingsItemsRef} className="space-y-1">
                        {settingsItems.map((item) => {
                            const isActive = pathname === item.href;
                            const LinkContent = (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className={`flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                                        isActive
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                    }`}
                                    onClick={() => isMobile && setMobileOpen(false)}
                                >
                                    <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                                    {(!collapsed || isMobile) && (
                                        <span className="ml-3 font-medium text-sm">{item.title}</span>
                                    )}
                                </Link>
                            );

                            return collapsed && !isMobile ? (
                                <TooltipProvider key={item.title} delayDuration={300}>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            {LinkContent}
                                        </TooltipTrigger>
                                        <TooltipContent side="right">
                                            <p>{item.title}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            ) : LinkContent;
                        })}
                    </nav>
                </div>
            </ScrollArea>

            {/* User Profile - Fixed at bottom */}
            {(!collapsed || isMobile) && user && (
                <div ref={userProfileRef} className="p-4 border-t border-border/50 shrink-0 bg-card/50">
                    <div className="flex items-center gap-3">
                        <Avatar className="ring-2 ring-primary/20 transition-all hover:ring-primary/40">
                            <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold">
                                {user.nome?.charAt(0).toUpperCase() || 'U'}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user.nome || 'Administrador'}</p>
                            <p className="text-xs text-muted-foreground truncate">{user.email || 'admin@consultorio.com'}</p>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="ml-auto hover:bg-destructive/10 hover:text-destructive transition-colors shrink-0"
                            onClick={logout}
                        >
                            <LogOut className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            )}

            {/* Logout button when collapsed */}
            {collapsed && !isMobile && user && (
                <div className="p-2 border-t border-border/50 shrink-0">
                    <TooltipProvider delayDuration={300}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="w-full hover:bg-destructive/10 hover:text-destructive transition-colors"
                                    onClick={logout}
                                >
                                    <LogOut className="w-5 h-5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                                <p>Sair</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            )}
        </div>
    );

    return (
        <>
            {/* Sidebar Desktop */}
            <aside
                ref={sidebarRef}
                className={`hidden lg:flex flex-col border-r border-border/50 bg-card/95 backdrop-blur-sm transition-all duration-300 relative h-screen ${
                    collapsed ? 'w-20' : 'w-64'
                }`}
            >
                <SidebarContent />

                {/* Toggle Button */}
                <Button
                    variant="outline"
                    size="icon"
                    className="absolute -right-3 top-20 h-6 w-6 rounded-full border border-border bg-background shadow-md hover:shadow-lg transition-all hover:scale-110 z-50"
                    onClick={handleCollapse}
                >
                    {collapsed ? (
                        <ChevronRight className="h-3 w-3" />
                    ) : (
                        <ChevronLeft className="h-3 w-3" />
                    )}
                </Button>
            </aside>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild className="lg:hidden">
                    <Button
                        variant="outline"
                        size="icon"
                        className="fixed top-4 left-4 z-50 shadow-lg"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0">
                    <SidebarContent isMobile />
                </SheetContent>
            </Sheet>
        </>
    );
}