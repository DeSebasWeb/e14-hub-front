import { MapPin, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { DepartamentoMapData } from '../../types/api.ts';
import PercentageRing from '../PercentageRing.tsx';

interface DepartmentDetailCardProps {
  depto: DepartamentoMapData | null;
}

function fmt(n: number): string {
  return n.toLocaleString('es-CO');
}

function pct(n: number): string {
  return n.toFixed(1) + '%';
}

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}

export default function DepartmentDetailCard({ depto }: DepartmentDetailCardProps) {
  const navigate = useNavigate();

  if (!depto) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-gray-100 bg-white p-6 shadow-card">
        <MapPin size={28} className="mb-2 text-gray-300" />
        <p className="text-center text-sm text-gray-400">
          Pasa el cursor sobre un departamento para ver detalles
        </p>
      </div>
    );
  }

  return (
    <div className="animate-slide-in-right rounded-lg border border-gray-100 bg-white p-4 shadow-card" key={depto.codDepto}>
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold capitalize text-gray-900">
            {depto.nombre.toLowerCase()}
          </h3>
          <p className="text-xs text-gray-500">{fmt(depto.totalMesas)} mesas totales</p>
        </div>
        <PercentageRing value={depto.porcentajeGeneral} size={52} strokeWidth={4} />
      </div>

      <div className="space-y-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-blue-700">Senado</span>
            <span className="tabular-nums text-gray-500">{fmt(depto.senado.mesasProcesadas)} ({pct(depto.senado.porcentaje)})</span>
          </div>
          <ProgressBar value={depto.senado.porcentaje} color="bg-blue-500" />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-amber-700">Cámara</span>
            <span className="tabular-nums text-gray-500">{fmt(depto.camara.mesasProcesadas)} ({pct(depto.camara.porcentaje)})</span>
          </div>
          <ProgressBar value={depto.camara.porcentaje} color="bg-amber-500" />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-emerald-700">Presidente</span>
            <span className="tabular-nums text-gray-500">{fmt(depto.presidente.mesasProcesadas)} ({pct(depto.presidente.porcentaje)})</span>
          </div>
          <ProgressBar value={depto.presidente.porcentaje} color="bg-emerald-500" />
        </div>
      </div>

      <button
        onClick={() => navigate(`/dashboard/departamento/${depto.codDepto}`)}
        className="mt-4 flex w-full items-center justify-center gap-1 rounded-md bg-gray-50 py-2 text-xs font-medium text-primary-700 transition-colors hover:bg-primary-50"
      >
        Ver municipios <ChevronRight size={14} />
      </button>
    </div>
  );
}
