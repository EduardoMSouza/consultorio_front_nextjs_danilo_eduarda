// src/app/(Dashboard)/layout.tsx
import { ReactNode } from 'react';
import LayoutWrapper from '@/components/layout/LayoutWrapper';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return <LayoutWrapper>{children}</LayoutWrapper>;
}