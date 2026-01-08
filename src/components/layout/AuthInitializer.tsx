// src/components/layout/AuthInitializer.tsx
'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/lib/stores/auth-store';

export default function AuthInitializer() {
    const checkAuth = useAuthStore((state) => state.checkAuth);

    useEffect(() => {
        // Verificar autenticação ao montar o componente
        checkAuth();

        // Verificar periodicamente (a cada 5 minutos)
        const interval = setInterval(() => {
            checkAuth();
        }, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, [checkAuth]);

    return null;
}