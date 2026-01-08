// src/app/layout.tsx (atualizado)
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AuthInitializer from '@/components/layout/AuthInitializer';
import { Toaster as SonnerToaster } from '@/components/ui/sonner';
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Consultório Pro | Sistema de Gestão Médica',
    description: 'Sistema completo de gestão para consultórios e clínicas médicas',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" suppressHydrationWarning>
        <body className={`${inter.className} antialiased`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <AuthInitializer />
            {children}
            <SonnerToaster
                position="bottom-right"
                expand={false}
                richColors
                closeButton
            />
        </ThemeProvider>
        </body>
        </html>
    );
}