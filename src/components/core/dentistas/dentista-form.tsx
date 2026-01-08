"use client"

import { useState } from "react"
import { FormBase, FieldWrapper, FormActions } from "@/components/base/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import type { DentistaRequest, DentistaResponse } from "@/types"

interface DentistaFormProps {
    initialData?: DentistaResponse
    onSubmit: (data: DentistaRequest) => Promise<void>
    isSubmitting?: boolean
    submitButtonText?: string
    cancelButtonText?: string
    onCancel?: () => void
}

const ESPECIALIDADES = [
    "Clínico Geral",
    "Ortodontia",
    "Periodontia",
    "Endodontia",
    "Implantodontia",
    "Odontopediatria",
    "Estética Dental",
    "Cirurgia Bucomaxilofacial",
    "Prótese Dentária",
    "Radiologia Odontológica"
]

export function DentistaForm({
                                 initialData,
                                 onSubmit,
                                 isSubmitting = false,
                                 submitButtonText = "Salvar",
                                 cancelButtonText = "Cancelar",
                                 onCancel
                             }: DentistaFormProps) {
    const [formData, setFormData] = useState<DentistaRequest>({
        nome: initialData?.nome || "",
        cro: initialData?.cro || "",
        especialidade: initialData?.especialidade || ESPECIALIDADES[0],
        telefone: initialData?.telefone || "",
        email: initialData?.email || "",
        ativo: initialData?.ativo !== undefined ? initialData.ativo : true,
    })
    const [errors, setErrors] = useState<Record<string, string>>({})

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {}

        if (!formData.nome.trim()) {
            newErrors.nome = "Nome é obrigatório"
        }

        if (!formData.cro.trim()) {
            newErrors.cro = "CRO é obrigatório"
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Email inválido"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        // Limpar erro do campo quando o usuário começa a digitar
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }))
        }
    }

    const handleSelectChange = (name: keyof DentistaRequest, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleCheckboxChange = (checked: boolean) => {
        setFormData(prev => ({ ...prev, ativo: checked }))
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!validateForm()) {
            toast.error("Por favor, corrija os erros no formulário")
            return
        }

        await onSubmit(formData)
    }

    return (
        <FormBase onSubmit={handleSubmit} className="max-w-2xl">
            <div className="space-y-6">
                {/* Informações Básicas */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Informações Básicas</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldWrapper
                            label="Nome Completo"
                            required
                            error={errors.nome}
                        >
                            <Input
                                name="nome"
                                value={formData.nome}
                                onChange={handleChange}
                                placeholder="Digite o nome completo"
                                required
                                disabled={isSubmitting}
                                className={errors.nome ? "border-destructive" : ""}
                            />
                        </FieldWrapper>

                        <FieldWrapper
                            label="CRO"
                            required
                            error={errors.cro}
                        >
                            <Input
                                name="cro"
                                value={formData.cro}
                                onChange={handleChange}
                                placeholder="Número do CRO"
                                required
                                disabled={isSubmitting}
                                className={errors.cro ? "border-destructive" : ""}
                            />
                        </FieldWrapper>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldWrapper
                            label="Email"
                            error={errors.email}
                        >
                            <Input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="email@exemplo.com"
                                disabled={isSubmitting}
                                className={errors.email ? "border-destructive" : ""}
                            />
                        </FieldWrapper>

                        <FieldWrapper label="Telefone">
                            <Input
                                name="telefone"
                                value={formData.telefone}
                                onChange={handleChange}
                                placeholder="(11) 99999-9999"
                                disabled={isSubmitting}
                            />
                        </FieldWrapper>
                    </div>
                </div>

                {/* Especialidade e Status */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Especialidade e Status</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldWrapper label="Especialidade">
                            <Select
                                value={formData.especialidade || ""}
                                onValueChange={(value) => handleSelectChange("especialidade", value)}
                                disabled={isSubmitting}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione uma especialidade" />
                                </SelectTrigger>
                                <SelectContent>
                                    {ESPECIALIDADES.map((especialidade) => (
                                        <SelectItem key={especialidade} value={especialidade}>
                                            {especialidade}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </FieldWrapper>

                        <FieldWrapper label="Status">
                            <div className="flex items-center space-x-2 pt-2">
                                <Checkbox
                                    id="ativo"
                                    checked={formData.ativo}
                                    onCheckedChange={handleCheckboxChange}
                                    disabled={isSubmitting}
                                />
                                <label
                                    htmlFor="ativo"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Dentista ativo na clínica
                                </label>
                            </div>
                        </FieldWrapper>
                    </div>
                </div>

                {/* Observações Adicionais */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Observações Adicionais</h3>
                    <FieldWrapper label="Observações (opcional)">
                        <Textarea
                            name="observacoes"
                            value={(formData as any).observacoes || ""}
                            onChange={handleChange}
                            placeholder="Observações importantes sobre o dentista..."
                            rows={4}
                            disabled={isSubmitting}
                        />
                    </FieldWrapper>
                </div>
            </div>

            <FormActions>
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    {cancelButtonText}
                </Button>
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-w-[150px]"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Processando...
                        </>
                    ) : (
                        submitButtonText
                    )}
                </Button>
            </FormActions>
        </FormBase>
    )
}