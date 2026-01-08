// app/login/page.tsx.tsx - Atualizar para validar token
'use client';

import { useState, FormEvent, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { User, Lock, ArrowRight, Stethoscope, Shield, Activity } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { gsap } from 'gsap';
import { toast } from 'sonner';
import {useAuthStore} from "@/lib/stores/auth-store";

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading, error, clearError, isAuthenticated } = useAuthStore();

    const [formData, setFormData] = useState({
        login: '',
        password: '',
    });
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    const containerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const featuresRef = useRef<HTMLDivElement>(null);
    const footerRef = useRef<HTMLParagraphElement>(null);
    const orb1Ref = useRef<HTMLDivElement>(null);
    const orb2Ref = useRef<HTMLDivElement>(null);
    const orb3Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isAuthenticated) {
            router.push('/Dashboard');
        }
    }, [isAuthenticated, router]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set([headerRef.current, cardRef.current, featuresRef.current, footerRef.current], {
                opacity: 0,
                y: 30
            });

            const tl = gsap.timeline();

            tl.to(headerRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out'
            })
                .to(cardRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out'
                }, '-=0.6')
                .to(featuresRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out'
                }, '-=0.6')
                .to(footerRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out'
                }, '-=0.6');

            gsap.to(orb1Ref.current, {
                y: -30,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            gsap.to(orb2Ref.current, {
                y: 30,
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            gsap.to(orb3Ref.current, {
                scale: 1.1,
                duration: 6,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const validateForm = () => {
        const errors: Record<string, string> = {};

        if (!formData.login.trim()) {
            errors.login = 'Informe seu email ou usuário';
        }

        if (!formData.password) {
            errors.password = 'Informe sua senha';
        } else if (formData.password.length < 6) {
            errors.password = 'A senha deve ter no mínimo 6 caracteres';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        clearError();

        if (!validateForm()) return;

        try {
            await login(formData);
            toast.success('Login realizado com sucesso!');
        } catch (err: any) {
            toast.error('Erro ao fazer login', {
                description: err.message || 'Verifique suas credenciais e tente novamente'
            });
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }));
        }
        if (error) clearError();
    };

    if (isAuthenticated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950 flex items-center justify-center">
                <div className="text-white">Redirecionando...</div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950 relative flex items-center justify-center p-4 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div ref={orb1Ref} className="absolute top-20 left-[10%] w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
                <div ref={orb2Ref} className="absolute bottom-20 right-[10%] w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
                <div ref={orb3Ref} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="w-full max-w-md relative z-10">
                <div ref={headerRef} className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-6 shadow-lg shadow-emerald-500/20">
                        <Stethoscope className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Bem-vindo de volta
                    </h1>
                    <p className="text-white/50">
                        Acesse sua conta para continuar
                    </p>
                </div>

                <div ref={cardRef} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
                                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                                {error}
                            </div>
                        )}

                        <Input
                            label="Email ou usuário"
                            icon={User}
                            placeholder="seu@email.com"
                            value={formData.login}
                            onChange={(e) => handleChange('login', e.target.value)}
                            error={formErrors.login}
                            autoComplete="username"
                        />

                        <Input
                            label="Senha"
                            icon={Lock}
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => handleChange('password', e.target.value)}
                            error={formErrors.password}
                            autoComplete="current-password"
                        />

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded bg-white/5 border border-white/10 text-emerald-500 focus:ring-emerald-500/20 focus:ring-offset-0 cursor-pointer"
                                />
                                <span className="text-white/50 group-hover:text-white/70 transition-colors">
                                    Lembrar de mim
                                </span>
                            </label>
                            <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                                Esqueceu a senha?
                            </a>
                        </div>

                        <Button type="submit" loading={isLoading} className="w-full mt-6">
                            Entrar
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </form>
                </div>

                <div ref={featuresRef} className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-white/40 text-sm">
                        <Shield className="w-5 h-5 text-emerald-500/60" />
                        <span>Conexão segura</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/40 text-sm">
                        <Activity className="w-5 h-5 text-emerald-500/60" />
                        <span>Sistema ativo</span>
                    </div>
                </div>

                <p ref={footerRef} className="text-center text-white/30 text-sm mt-8">
                    © 2024 Consultório. Todos os direitos reservados.
                </p>
            </div>
        </div>
    );
}