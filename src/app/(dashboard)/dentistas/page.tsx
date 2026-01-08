// app/dentistas/page.tsx.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import {
    Plus,
    Search,
    Filter,
    Download,
    Edit,
    Trash2,
    MoreVertical,
    UserCheck,
    UserX,
    Users,
    Layers,
    RefreshCw
} from 'lucide-react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useDentistas } from '@/hooks/useDentistas';
import { useDentistaActions } from '@/hooks/useDentistaActions';
import { useDentistaEstatisticas } from '@/hooks/useDentistaEstatisticas';
import { DentistaResponse } from '@/lib/api/dentista.service';
import { Skeleton } from '@/components/ui/skeleton';
import {DeleteDialog} from "@/components/core/dentistas/DeleteDialog";
import {DentistaDialog} from "@/components/core/dentistas/DentistaDialog";

export default function DentistasPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [especialidadeFilter, setEspecialidadeFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState<boolean | undefined>(undefined);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedDentista, setSelectedDentista] = useState<DentistaResponse | null>(null);
    const [page, setPage] = useState(0);

    // Hooks
    const { dentistas, loading, refetch } = useDentistas({
        termo: searchTerm,
        ativo: statusFilter,
        page,
        size: 20,
    });

    const { estatisticas, loading: statsLoading } = useDentistaEstatisticas();
    const { criar, atualizar, deletar, toggleStatus, loading: actionLoading } = useDentistaActions();

    const statsRef = useRef<HTMLDivElement>(null);
    const filtersRef = useRef<HTMLDivElement>(null);
    const tableRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!loading && dentistas) {
            const ctx = gsap.context(() => {
                const tl = gsap.timeline();

                tl.from(statsRef.current?.children || [], {
                    opacity: 0,
                    y: 30,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'power2.out'
                })
                    .from(filtersRef.current, {
                        opacity: 0,
                        y: 20,
                        duration: 0.5,
                        ease: 'power2.out'
                    }, '-=0.2')
                    .from(tableRef.current, {
                        opacity: 0,
                        y: 20,
                        duration: 0.5,
                        ease: 'power2.out'
                    }, '-=0.2');
            });

            return () => ctx.revert();
        }
    }, [loading, dentistas]);

    const stats = [
        {
            label: 'Total de Dentistas',
            value: estatisticas?.total.toString() || '0',
            icon: Users,
            color: 'text-emerald-600 dark:text-emerald-400',
            bg: 'bg-emerald-50 dark:bg-emerald-950'
        },
        {
            label: 'Inativos',
            value: estatisticas?.inativos.toString() || '0',
            icon: UserX,
            color: 'text-amber-600 dark:text-amber-400',
            bg: 'bg-amber-50 dark:bg-amber-950'
        },
        {
            label: 'Ativos',
            value: estatisticas?.ativos.toString() || '0',
            icon: UserCheck,
            color: 'text-teal-600 dark:text-teal-400',
            bg: 'bg-teal-50 dark:bg-teal-950'
        },
        {
            label: 'Especialidades',
            value: estatisticas ? Object.keys(estatisticas.porEspecialidade).length.toString() : '0',
            icon: Layers,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-950'
        },
    ];

    const especialidades = estatisticas
        ? Object.keys(estatisticas.porEspecialidade)
        : ['Ortodontia', 'Implante', 'Endodontia', 'Periodontia', 'Prótese'];

    const handleEdit = (dentista: DentistaResponse) => {
        setSelectedDentista(dentista);
        setDialogOpen(true);
    };

    const handleDelete = (dentista: DentistaResponse) => {
        setSelectedDentista(dentista);
        setDeleteDialogOpen(true);
    };

    const handleNew = () => {
        setSelectedDentista(null);
        setDialogOpen(true);
    };

    const handleSave = async (data: any) => {
        try {
            if (selectedDentista) {
                await atualizar(selectedDentista.id, data);
            } else {
                await criar(data);
            }
            setDialogOpen(false);
            refetch();
        } catch (error) {
            console.error('Erro ao salvar:', error);
        }
    };

    const handleConfirmDelete = async () => {
        if (selectedDentista) {
            try {
                await deletar(selectedDentista.id);
                setDeleteDialogOpen(false);
                refetch();
            } catch (error) {
                console.error('Erro ao deletar:', error);
            }
        }
    };

    const handleToggleStatus = async (dentista: DentistaResponse) => {
        try {
            await toggleStatus(dentista.id, dentista.ativo);
            refetch();
        } catch (error) {
            console.error('Erro ao alterar status:', error);
        }
    };

    const handleStatusFilterChange = (value: string) => {
        if (value === 'all') {
            setStatusFilter(undefined);
        } else if (value === 'ativo') {
            setStatusFilter(true);
        } else if (value === 'inativo') {
            setStatusFilter(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Gestão de Dentistas</h1>
                    <p className="text-muted-foreground">Gerencie os profissionais do consultório</p>
                </div>
                <Button onClick={refetch} variant="outline" size="icon" disabled={loading}>
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statsLoading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                        <Card key={i}>
                            <CardContent className="pt-6">
                                <Skeleton className="h-12 w-12 rounded-xl mb-4" />
                                <Skeleton className="h-8 w-16 mb-1" />
                                <Skeleton className="h-4 w-32" />
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    stats.map((stat) => (
                        <Card key={stat.label} className="card-hover">
                            <CardContent className="pt-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                    </div>
                                </div>
                                <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                                <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            {/* Filters and Actions */}
            <Card ref={filtersRef}>
                <CardContent className="pt-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Buscar por nome ou CRO..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-2">
                            <Select value={especialidadeFilter} onValueChange={setEspecialidadeFilter}>
                                <SelectTrigger className="w-[180px]">
                                    <Filter className="h-4 w-4 mr-2" />
                                    <SelectValue placeholder="Especialidade" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Todas</SelectItem>
                                    {especialidades.map(esp => (
                                        <SelectItem key={esp} value={esp}>{esp}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={statusFilter === undefined ? 'all' : statusFilter ? 'ativo' : 'inativo'}
                                onValueChange={handleStatusFilterChange}
                            >
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Todos</SelectItem>
                                    <SelectItem value="ativo">Ativos</SelectItem>
                                    <SelectItem value="inativo">Inativos</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon">
                                <Download className="h-4 w-4" />
                            </Button>
                            <Button onClick={handleNew} className="btn-emerald">
                                <Plus className="h-4 w-4 mr-2" />
                                Novo Dentista
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Table */}
            <Card ref={tableRef}>
                <CardHeader>
                    <CardTitle>Lista de Dentistas</CardTitle>
                    <CardDescription>
                        {loading ? (
                            'Carregando...'
                        ) : (
                            `${dentistas?.totalElements || 0} ${dentistas?.totalElements === 1 ? 'dentista encontrado' : 'dentistas encontrados'}`
                        )}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-lg border border-border overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-muted/50">
                                    <TableHead className="font-semibold">Nome</TableHead>
                                    <TableHead className="font-semibold">CRO</TableHead>
                                    <TableHead className="font-semibold">Especialidade</TableHead>
                                    <TableHead className="font-semibold">Telefone</TableHead>
                                    <TableHead className="font-semibold">E-mail</TableHead>
                                    <TableHead className="font-semibold">Status</TableHead>
                                    <TableHead className="font-semibold text-right">Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                            <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                                        </TableRow>
                                    ))
                                ) : !dentistas || dentistas.content.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                            Nenhum dentista encontrado
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    dentistas.content.map((dentista) => (
                                        <TableRow key={dentista.id} className="hover:bg-muted/50 transition-colors">
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-semibold text-sm">
                                                        {dentista.nome.charAt(0)}
                                                    </div>
                                                    {dentista.nome}
                                                </div>
                                            </TableCell>
                                            <TableCell>{dentista.cro}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="badge-emerald">
                                                    {dentista.especialidade}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{dentista.telefone || '-'}</TableCell>
                                            <TableCell className="text-muted-foreground">{dentista.email || '-'}</TableCell>
                                            <TableCell>
                                                {dentista.ativo ? (
                                                    <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
                                                        Ativo
                                                    </Badge>
                                                ) : (
                                                    <Badge variant="secondary" className="bg-muted text-muted-foreground">
                                                        Inativo
                                                    </Badge>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={() => handleEdit(dentista)}>
                                                            <Edit className="h-4 w-4 mr-2" />
                                                            Editar
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleToggleStatus(dentista)}>
                                                            {dentista.ativo ? (
                                                                <>
                                                                    <UserX className="h-4 w-4 mr-2" />
                                                                    Inativar
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <UserCheck className="h-4 w-4 mr-2" />
                                                                    Ativar
                                                                </>
                                                            )}
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem
                                                            onClick={() => handleDelete(dentista)}
                                                            className="text-destructive focus:text-destructive"
                                                        >
                                                            <Trash2 className="h-4 w-4 mr-2" />
                                                            Excluir
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    {dentistas && dentistas.totalPages > 1 && (
                        <div className="flex items-center justify-between mt-4">
                            <p className="text-sm text-muted-foreground">
                                Página {dentistas.number + 1} de {dentistas.totalPages}
                            </p>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => Math.max(0, p - 1))}
                                    disabled={dentistas.first || loading}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={dentistas.last || loading}
                                >
                                    Próxima
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Dialogs */}
            <DentistaDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                dentista={selectedDentista}
                onSave={handleSave}
            />

            <DeleteDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                dentista={selectedDentista}
                onConfirm={handleConfirmDelete}
            />
        </div>
    );
}