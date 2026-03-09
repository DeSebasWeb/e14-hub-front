import { useState, Fragment } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import type { MunicipioCobertura, TipoE14 } from '../../types/api.ts';
import ZonasTable from './ZonasTable.tsx';

interface MunicipiosTableProps {
  data: MunicipioCobertura[];
  codDepto: number;
  tipo?: TipoE14;
}

export default function MunicipiosTable({ data, codDepto, tipo }: MunicipiosTableProps) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-card">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr className="bg-gray-50/80">
            <th className="w-8 px-3 py-2.5" />
            <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400">Municipio</th>
            <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Total</th>
            <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Procesadas</th>
            <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400">Cobertura</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((m) => {
            const isExpanded = expanded === m.codMipio;
            return (
              <Fragment key={m.codMipio}>
                <tr
                  onClick={() => setExpanded(isExpanded ? null : m.codMipio)}
                  className="cursor-pointer transition-colors hover:bg-gray-50"
                >
                  <td className="px-3 py-2.5 text-gray-400">
                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </td>
                  <td className="px-4 py-2.5 text-sm font-medium text-gray-900">{m.nomMipio}</td>
                  <td className="px-4 py-2.5 text-right text-sm tabular-nums text-gray-600">
                    {m.totalMesas.toLocaleString('es-CO')}
                  </td>
                  <td className="px-4 py-2.5 text-right text-sm tabular-nums text-gray-600">
                    {m.mesasProcesadas.toLocaleString('es-CO')}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-primary-500 transition-all duration-500"
                          style={{ width: `${Math.min(m.porcentaje, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs tabular-nums text-gray-500">{m.porcentaje.toFixed(1)}%</span>
                    </div>
                  </td>
                </tr>
                {isExpanded && (
                  <tr>
                    <td colSpan={5} className="bg-gray-50/50 px-4 py-3">
                      <ZonasTable codDepto={codDepto} codMipio={m.codMipio} tipo={tipo} />
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
