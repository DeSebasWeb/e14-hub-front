import { FileText } from 'lucide-react';
import type { TipoE14 } from '../../types/api.ts';
import { useMesas } from '../../hooks/useCobertura.ts';
import LoadingSpinner from '../LoadingSpinner.tsx';

interface MesasPanelProps {
  puestoId: number;
  tipo?: TipoE14;
}

const tipoBadge: Record<string, string> = {
  SENADO: 'bg-blue-100 text-blue-700',
  CAMARA: 'bg-amber-100 text-amber-700',
  PRESIDENTE: 'bg-emerald-100 text-emerald-700',
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function MesasPanel({ puestoId, tipo }: MesasPanelProps) {
  const { data: mesas, isLoading } = useMesas(puestoId, tipo);

  if (isLoading) return <LoadingSpinner />;
  if (!mesas || mesas.length === 0) return <p className="py-2 text-center text-xs text-gray-400">Sin mesas procesadas</p>;

  return (
    <div className="overflow-hidden rounded-md border border-gray-100 bg-white">
      <table className="min-w-full divide-y divide-gray-100">
        <thead>
          <tr className="bg-gray-50/60">
            <th className="px-3 py-1.5 text-left text-[10px] font-semibold uppercase text-gray-400">Mesa</th>
            <th className="px-3 py-1.5 text-left text-[10px] font-semibold uppercase text-gray-400">Tipo</th>
            <th className="px-3 py-1.5 text-left text-[10px] font-semibold uppercase text-gray-400">E-14</th>
            <th className="px-3 py-1.5 text-left text-[10px] font-semibold uppercase text-gray-400">Estado</th>
            <th className="px-3 py-1.5 text-left text-[10px] font-semibold uppercase text-gray-400">Recibido</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {mesas.map((m) => (
            <tr key={m.mesaId} className="animate-fade-in">
              <td className="px-3 py-1.5 text-sm tabular-nums text-gray-700">{m.numeroMesa}</td>
              <td className="px-3 py-1.5">
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${tipoBadge[m.tipo] ?? 'bg-gray-100 text-gray-600'}`}>
                  {m.tipo}
                </span>
              </td>
              <td className="px-3 py-1.5">
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <FileText size={12} className="text-gray-400" />
                  <span className="max-w-[180px] truncate">{m.e14Name}</span>
                </div>
              </td>
              <td className="px-3 py-1.5">
                <span className="rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-medium text-green-700">
                  {m.estado}
                </span>
              </td>
              <td className="px-3 py-1.5 text-xs tabular-nums text-gray-500">{formatDate(m.recibidoAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
