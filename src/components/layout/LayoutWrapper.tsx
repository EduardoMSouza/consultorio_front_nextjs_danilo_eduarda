// components/layout/LayoutWrapper.tsx
'use client';

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import {useAuthStore} from "@/lib/stores/auth-store";

const publicRoutes = ['/login', '/register', '/forgot-password'];

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { isAuthenticated } = useAuthStore();
    const mainRef = useRef<HTMLElement>(null);

    const isPublicRoute = publicRoutes.includes(pathname || '');
    const shouldShowLayout = isAuthenticated && !isPublicRoute;

    useEffect(() => {
        if (!shouldShowLayout || !mainRef.current) return;

        const ctx = gsap.context(() => {
            gsap.from(mainRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: 'power2.out'
            });
        }, mainRef);

        return () => ctx.revert();
    }, [shouldShowLayout, pathname]);

    if (!shouldShowLayout) {
        return <>{children}</>;
    }

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            {/* Sidebar - Full height */}
            <Sidebar />

            {/* Main content area */}
            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Topbar */}
                <Topbar />

                {/* Scrollable content */}
                <main
                    ref={mainRef}
                    className="flex-1 overflow-y-auto bg-muted/20 p-6 lg:p-8"
                >
                    <div className="mx-auto max-w-7xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}