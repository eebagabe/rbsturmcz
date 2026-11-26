import { useState } from "react"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type Props = {
  titulo: string
  placeholder: string
  itens: string[]
  onChange: (itens: string[]) => void
}

export function Cadastro({ titulo, placeholder, itens, onChange }: Props) {
  const [novo, setNovo] = useState("")

  function adicionar(e: React.FormEvent) {
    e.preventDefault()
    const nome = novo.trim()
    if (!nome || itens.includes(nome)) return
    onChange([...itens, nome])
    setNovo("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{titulo}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <form onSubmit={adicionar} className="flex gap-2">
          <Input value={novo} onChange={(e) => setNovo(e.target.value)} placeholder={placeholder} className="h-10" />
          <Button type="submit" className="h-10">Adicionar</Button>
        </form>
        {itens.length === 0 && <p className="text-sm text-muted-foreground">Nenhum cadastrado.</p>}
        <ul className="divide-y">
          {itens.map((item) => (
            <li key={item} className="flex items-center justify-between py-2">
              <span>{item}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Remover ${item}`}
                onClick={() => confirm(`Remover "${item}"?`) && onChange(itens.filter((i) => i !== item))}
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
