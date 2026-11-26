import { useEffect, useState } from "react"

// shortcut: dados só no localStorage deste aparelho/navegador, migrar para backend quando precisar compartilhar entre aparelhos
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : initial
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue] as const
}

export type Ordem = {
  id: string
  tipo: "Passeio" | "Transfer"
  cliente: string
  data: string
  horario: string
  saida: string
  veiculo: string
  motorista: string
  voo: string
  chegada: string
  valor: string
  observacoes: string
  criadoEm: string
}

export const ordemVazia = (): Ordem => ({
  id: crypto.randomUUID(),
  tipo: "Transfer",
  cliente: "",
  data: "",
  horario: "",
  saida: "",
  veiculo: "",
  motorista: "",
  voo: "",
  chegada: "",
  valor: "",
  observacoes: "",
  criadoEm: new Date().toISOString(),
})

export function formatarValor(valor: string) {
  const n = Number(valor.replace(/\./g, "").replace(",", "."))
  return valor && !Number.isNaN(n)
    ? n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : valor
}

// "2026-11-26" -> "26/11/2026"
export const formatarData = (data?: string) => (data ? data.split("-").reverse().join("/") : "")
