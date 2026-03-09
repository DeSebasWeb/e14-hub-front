import { useState, Fragment } from 'react';
import { MapPin, ChevronRight, ChevronDown } from 'lucide-react';
import type { TipoE14 } from '../../types/api.ts';
import { usePuestos } from '../../hooks/useCobertura.ts';
import MesasPanel from './MesasPanel.tsx';
import LoadingSpinner from '../LoadingSpinner.tsx';

interface PuestosTableProps {
  codDepto: number;
  codMipio: number;
  codZona: number;
  tipo?: TipoE14;
}

export default function PuestosTable({ codDepto, codMipio, codZona, tipo }: PuestosTableProps) {
  const { data: puestos, isLoading } = usePuestos(codDepto, codMipio, codZona, tipo);
  const [expanded, setExpanded] = useState<number | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (!puestos || puestos.length === 0) return <p className="py-2 text-center text-sm text-gray-400">Sin puestos</p>;

  return (
    <div className="space-y-1">
      {puestos.map((p) => {
        const isExpanded = expanded === p.idDivipol;
        return (
          <Fragment key={p.idDivipol}>
            <div
              onClick={() => setExpanded(isExpanded ? null : p.idDivipol)}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-gray-100 bg-white px-3 py-2.5 transition-colors hover:bg-gray-50"
            >
              <div className="text-gray-400">
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </div>
              <MapPin size={14} className="shrink-0 text-primary-400" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">{p.nomPuesto}</p>
                {p.direccion && <p className="truncate text-xs text-gray-500">{p.direccion}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-xs tabular-nums text-gray-500">
                  {p.mesasProcesadas}/{p.totalMesas}
                </span>
                <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-primary-700">
                  {p.porcentaje.toFixed(1)}%
                </span>
              </div>
            </div>
            {isExpanded && (
              <div className="ml-8 mt-1 mb-2">
                <MesasPanel puestoId={p.idDivipol} tipo={tipo} />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
