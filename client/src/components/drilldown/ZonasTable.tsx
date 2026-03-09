import { useState, Fragment } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import type { TipoE14 } from '../../types/api.ts';
import { useZonas } from '../../hooks/useCobertura.ts';
import PuestosTable from './PuestosTable.tsx';
import LoadingSpinner from '../LoadingSpinner.tsx';

interface ZonasTableProps {
  codDepto: number;
  codMipio: number;
  tipo?: TipoE14;
}

export default function ZonasTable({ codDepto, codMipio, tipo }: ZonasTableProps) {
  const { data: zonas, isLoading } = useZonas(codDepto, codMipio, tipo);
  const [expanded, setExpanded] = useState<number | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (!zonas || zonas.length === 0) return <p className="py-3 text-center text-sm text-gray-400">Sin zonas</p>;

  return (
    <div className="overflow-hidden rounded-md border border-gray-200 bg-white">
      <table className="min-w-full divide-y divide-gray-100">
        <thead>
          <tr className="bg-gray-50/60">
            <th className="w-8 px-3 py-2" />
            <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase text-gray-400">Zona</th>
            <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase text-gray-400">Total</th>
            <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase text-gray-400">Procesadas</th>
            <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase text-gray-400">Cobertura</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {zonas.map((z) => {
            const isExpanded = expanded === z.codZona;
            return (
              <Fragment key={z.codZona}>
                <tr
                  onClick={() => setExpanded(isExpanded ? null : z.codZona)}
                  className="cursor-pointer transition-colors hover:bg-gray-50"
                >
                  <td className="px-3 py-2 text-gray-400">
                    {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                  </td>
                  <td className="px-3 py-2 text-sm text-gray-800">Zona {z.codZona}</td>
                  <td className="px-3 py-2 text-right text-sm tabular-nums text-gray-600">{z.totalMesas.toLocaleString('es-CO')}</td>
                  <td className="px-3 py-2 text-right text-sm tabular-nums text-gray-600">{z.mesasProcesadas.toLocaleString('es-CO')}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100">
                        <div className="h-full rounded-full bg-primary-400 transition-all duration-500" style={{ width: `${Math.min(z.porcentaje, 100)}%` }} />
                      </div>
                      <span className="text-xs tabular-nums text-gray-500">{z.porcentaje.toFixed(1)}%</span>
                    </div>
                  </td>
                </tr>
                {isExpanded && (
                  <tr>
                    <td colSpan={5} className="bg-gray-50/30 px-3 py-2">
                      <PuestosTable codDepto={codDepto} codMipio={codMipio} codZona={z.codZona} tipo={tipo} />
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
