import { useEffect, useState } from "react"
import { Pencil, Printer, Trash2 } from "lucide-react"
import { toast } from "sonner"
import logo from "@/assets/logo.jpg"
import { Cadastro } from "@/components/Cadastro"
import { OrdemForm } from "@/components/OrdemForm"
import { OrdemPrint } from "@/components/OrdemPrint"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Toaster } from "@/components/ui/sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatarData, formatarValor, ordemVazia, useLocalStorage, type Ordem } from "@/lib/storage"

export default function App() {
  const [ordens, setOrdens] = useLocalStorage<Ordem[]>("rbs:ordens", [])
  const [veiculos, setVeiculos] = useLocalStorage<string[]>("rbs:veiculos", [])
  const [motoristas, setMotoristas] = useLocalStorage<string[]>("rbs:motoristas", [])
  const [aba, setAba] = useState("nova")
  const [form, setForm] = useState(ordemVazia)
  const [editando, setEditando] = useState(false)
  // n força novo print mesmo se for a mesma ordem
  const [impressao, setImpressao] = useState<{ ordem: Ordem; n: number } | null>(null)

  useEffect(() => {
    if (impressao) window.print()
  }, [impressao])

  function salvar(ordem: Ordem) {
    setOrdens(editando ? ordens.map((x) => (x.id === ordem.id ? ordem : x)) : [ordem, ...ordens])
    toast.success("Ordem salva")
    novo()
    setAba("salvas")
  }

  function novo() {
    setForm(ordemVazia())
    setEditando(false)
  }

  function editar(ordem: Ordem) {
    setForm(ordem)
    setEditando(true)
    setAba("nova")
  }

  function excluir(ordem: Ordem) {
    if (confirm(`Excluir ordem de ${ordem.cliente}?`)) setOrdens(ordens.filter((x) => x.id !== ordem.id))
  }

  return (
    <>
      <div className="min-h-dvh bg-slate-50 print:hidden">
        <header className="sticky top-0 z-10 flex items-center gap-3 bg-blue-800 px-4 py-2 text-white shadow">
          <img src={logo} alt="RBS Tur" className="size-11 rounded-md object-cover" />
          <div>
            <p className="font-bold leading-tight">RBS Tur</p>
            <p className="text-xs text-blue-100">Ordens de serviço</p>
          </div>
        </header>

        <main className="mx-auto max-w-xl p-4">
          <Tabs value={aba} onValueChange={(v) => setAba(v as string)}>
            <TabsList className="mb-4 grid h-10 w-full grid-cols-3">
              <TabsTrigger value="nova">{editando ? "Editar" : "Nova"}</TabsTrigger>
              <TabsTrigger value="salvas">Salvas ({ordens.length})</TabsTrigger>
              <TabsTrigger value="cadastros">Cadastros</TabsTrigger>
            </TabsList>

            <TabsContent value="nova">
              <Card>
                <CardContent>
                  <OrdemForm
                    key={form.id}
                    inicial={form}
                    veiculos={veiculos}
                    motoristas={motoristas}
                    onSalvar={salvar}
                    onCancelar={editando ? novo : undefined}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="salvas" className="space-y-3">
              {ordens.length === 0 && <p className="text-center text-muted-foreground">Nenhuma ordem salva.</p>}
              {ordens.map((o) => (
                <Card key={o.id}>
                  <CardContent className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">{o.cliente}</p>
                        <p className="text-xs text-muted-foreground">
                          {[o.tipo, formatarData(o.data), o.horario].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      <span className="font-semibold text-blue-800">{formatarValor(o.valor)}</span>
                    </div>
                    <p className="text-sm">
                      {o.saida || "-"} → {o.chegada || "-"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {[o.veiculo, o.motorista, o.voo && `Voo ${o.voo}`].filter(Boolean).join(" · ")}
                    </p>
                    <div className="flex gap-2 pt-1">
                      <Button className="h-10 flex-1" onClick={() => setImpressao({ ordem: o, n: Date.now() })}>
                        <Printer /> PDF
                      </Button>
                      <Button variant="outline" className="h-10" aria-label="Editar" onClick={() => editar(o)}>
                        <Pencil />
                      </Button>
                      <Button variant="outline" className="h-10" aria-label="Excluir" onClick={() => excluir(o)}>
                        <Trash2 />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="cadastros" className="space-y-4">
              <Cadastro titulo="Veículos" placeholder="Ex: Spin Branca ABC-1234" itens={veiculos} onChange={setVeiculos} />
              <Cadastro titulo="Motoristas" placeholder="Nome do motorista" itens={motoristas} onChange={setMotoristas} />
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {impressao && (
        <div className="hidden print:block">
          <OrdemPrint ordem={impressao.ordem} />
        </div>
      )}
      <Toaster position="top-center" />
    </>
  )
}
