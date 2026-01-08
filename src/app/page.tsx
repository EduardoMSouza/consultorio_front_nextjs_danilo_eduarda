// src/app/page.tsx (atualizado)
'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { gsap } from 'gsap';
import { Loader2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function HomePage() {
    const router = useRouter();
    const { isAuthenticated, checkAuth } = useAuthStore();
    const loaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        if (isAuthenticated) {
            router.push(ROUTES.DASHBOARD);
        } else {
            router.push(ROUTES.LOGIN);
        }
    }, [isAuthenticated, router]);

    useEffect(() => {
        if (!loaderRef.current) return;

        const ctx = gsap.context(() => {
            gsap.to(loaderRef.current, {
                rotation: 360,
                duration: 1,
                ease: 'linear',
                repeat: -1
            });
        }, loaderRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20">
            <div className="flex flex-col items-center gap-4">
                <div ref={loaderRef}>
                    <Loader2 className="w-8 h-8 text-primary" />
                </div>
                <p className="text-muted-foreground animate-pulse">
                    Carregando...
                </p>
            </div>
        </div>
    );
}