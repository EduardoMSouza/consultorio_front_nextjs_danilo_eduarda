'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';

export default function NotFound() {
    const router = useRouter();

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="text-center space-y-6 max-w-md">
                <div className="space-y-2">
                    <h1 className="text-9xl font-bold text-primary">404</h1>
                    <h2 className="text-2xl font-semibold text-foreground">
                        Página não encontrada
                    </h2>
                    <p className="text-muted-foreground">
                        A página que você está procurando não existe ou foi movida.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                        variant="outline"
                        onClick={() => router.back()}
                        className="gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Voltar
                    </Button>
                    <Button
                        asChild
                        className="gap-2 btn-emerald"
                    >
                        <Link href={ROUTES.DASHBOARD}>
                            <Home className="w-4 h-4" />
                            Ir para Dashboard
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}