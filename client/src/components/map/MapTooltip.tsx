import type { DepartamentoMapData } from '../../types/api.ts';

interface MapTooltipProps {
  depto: DepartamentoMapData | null;
  position: { x: number; y: number };
  visible: boolean;
}

function fmt(n: number): string {
  return n.toLocaleString('es-CO');
}

function pct(n: number): string {
  return n.toFixed(1) + '%';
}

export default function MapTooltip({ depto, position, visible }: MapTooltipProps) {
  return (
    <div
      className="pointer-events-none fixed z-50 min-w-[220px] rounded-xl bg-gray-900/95 px-4 py-3 text-sm text-white shadow-xl backdrop-blur-sm transition-opacity duration-150"
      style={{
        left: position.x + 14,
        top: position.y - 10,
        opacity: visible && depto ? 1 : 0,
      }}
    >
      {!depto ? null : (<>

      <p className="mb-2 text-base font-semibold capitalize">
        {depto.nombre.toLowerCase()}
      </p>
      <p className="mb-1 text-gray-300">
        Total mesas: <span className="text-white font-medium">{fmt(depto.totalMesas)}</span>
      </p>
      <div className="mt-2 space-y-1 border-t border-gray-700 pt-2">
        <div className="flex justify-between">
          <span className="text-blue-300">Senado</span>
          <span>{fmt(depto.senado.mesasProcesadas)} ({pct(depto.senado.porcentaje)})</span>
        </div>
        <div className="flex justify-between">
          <span className="text-amber-300">Camara</span>
          <span>{fmt(depto.camara.mesasProcesadas)} ({pct(depto.camara.porcentaje)})</span>
        </div>
        <div className="flex justify-between">
          <span className="text-emerald-300">Presidente</span>
          <span>{fmt(depto.presidente.mesasProcesadas)} ({pct(depto.presidente.porcentaje)})</span>
        </div>
      </div>
      </>)}
    </div>
  );
}
