import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Ordem } from "@/lib/storage"

type Props = {
  inicial: Ordem
  veiculos: string[]
  motoristas: string[]
  onSalvar: (ordem: Ordem) => void
  onCancelar?: () => void
}

function Escolha({ label, value, opcoes, onChange }: { label: string; value: string; opcoes: string[]; onChange: (v: string) => void }) {
  // mantém valor antigo visível mesmo se foi removido do cadastro
  const itens = value && !opcoes.includes(value) ? [value, ...opcoes] : opcoes
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Select value={value || null} onValueChange={(v) => onChange((v as string) ?? "")}>
        <SelectTrigger className="h-10 w-full">
          <SelectValue placeholder={itens.length ? "Selecione" : "Cadastre na aba Cadastros"} />
        </SelectTrigger>
        <SelectContent>
          {itens.map((o) => (
            <SelectItem key={o} value={o}>{o}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export function OrdemForm({ inicial, veiculos, motoristas, onSalvar, onCancelar }: Props) {
  const [o, setO] = useState(inicial)
  const set = (campo: keyof Ordem) => (v: string) => setO({ ...o, [campo]: v })
  const texto = (campo: keyof Ordem, label: string, extra?: React.ComponentProps<typeof Input>) => (
    <div className="space-y-1.5">
      <Label htmlFor={campo}>{label}</Label>
      <Input id={campo} className="h-10" value={o[campo] ?? ""} onChange={(e) => set(campo)(e.target.value)} {...extra} />
    </div>
  )

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        onSalvar(o)
      }}
    >
      <Escolha label="Tipo de serviço" value={o.tipo} opcoes={["Transfer", "Passeio"]} onChange={set("tipo")} />
      {texto("cliente", "Nome do cliente", { required: true })}
      <div className="grid grid-cols-2 gap-3">
        {texto("data", "Data", { type: "date" })}
        {texto("horario", "Horário", { type: "time" })}
      </div>
      {texto("saida", "Local de saída")}
      {texto("chegada", "Local de chegada")}
      {texto("voo", "Voo", { placeholder: "Ex: G3 1234" })}
      <Escolha label="Veículo" value={o.veiculo} opcoes={veiculos} onChange={set("veiculo")} />
      <Escolha label="Motorista" value={o.motorista} opcoes={motoristas} onChange={set("motorista")} />
      {texto("valor", "Valor (R$)", { inputMode: "decimal", placeholder: "0,00" })}
      <div className="space-y-1.5">
        <Label htmlFor="observacoes">Observações</Label>
        <Textarea id="observacoes" rows={4} value={o.observacoes} onChange={(e) => set("observacoes")(e.target.value)} />
      </div>
      <div className="flex gap-2">
        {onCancelar && (
          <Button type="button" variant="outline" className="h-11 flex-1" onClick={onCancelar}>Cancelar</Button>
        )}
        <Button type="submit" className="h-11 flex-1">Salvar</Button>
      </div>
    </form>
  )
}
