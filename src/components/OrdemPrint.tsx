import logo from "@/assets/logo.jpg"
import { formatarData, formatarValor, type Ordem } from "@/lib/storage"

export function OrdemPrint({ ordem }: { ordem: Ordem }) {
  const linhas: [string, string][] = [
    ["Tipo de serviço", ordem.tipo],
    ["Cliente", ordem.cliente],
    ["Data", formatarData(ordem.data)],
    ["Horário", ordem.horario],
    ["Local de saída", ordem.saida],
    ["Local de chegada", ordem.chegada],
    ["Voo", ordem.voo],
    ["Veículo", ordem.veiculo],
    ["Motorista", ordem.motorista],
    ["Valor", formatarValor(ordem.valor)],
  ]
  return (
    <div className="mx-auto max-w-2xl p-8 text-black">
      <div className="mb-6 flex items-center gap-4 border-b-2 border-blue-700 pb-4">
        <img src={logo} alt="RBS Tur" className="size-24 rounded-lg object-cover" />
        <div>
          <h1 className="text-2xl font-bold text-blue-800">RBS Tur Viagens e Turismo</h1>
          <p className="text-sm">Ordem de serviço: {ordem.tipo}</p>
          <p className="text-sm">Emitida em {new Date(ordem.criadoEm).toLocaleString("pt-BR")}</p>
        </div>
      </div>
      <table className="w-full border-collapse text-base">
        <tbody>
          {linhas.map(([label, valor]) => (
            <tr key={label} className="border-b">
              <th className="w-48 py-2 pr-4 text-left font-semibold">{label}</th>
              <td className="py-2">{valor || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4">
        <p className="font-semibold">Observações</p>
        <p className="min-h-16 whitespace-pre-wrap rounded border p-2">{ordem.observacoes || "-"}</p>
      </div>
    </div>
  )
}
