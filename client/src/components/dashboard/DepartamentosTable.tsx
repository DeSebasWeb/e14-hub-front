import { useNavigate } from 'react-router-dom';
import type { DepartamentoCobertura } from '../../types/api.ts';
import LoadingSpinner from '../LoadingSpinner.tsx';
import ErrorAlert from '../ErrorAlert.tsx';

interface DepartamentosTableProps {
  data?: DepartamentoCobertura[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  highlightedDepto?: number | null;
  onRowClick?: (codDepto: number) => void;
}

export default function DepartamentosTable({
  data,
  isLoading,
  error,
  onRetry,
  highlightedDepto,
  onRowClick,
}: DepartamentosTableProps) {
  const navigate = useNavigate();

  const handleClick = (codDepto: number) => {
    if (onRowClick) {
      onRowClick(codDepto);
    } else {
      navigate(`/dashboard/departamento/${codDepto}`);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-card">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr className="bg-gray-50/80">
            <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400">Departamento</th>
            <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Total</th>
            <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Procesadas</th>
            <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400">Cobertura</th>
            <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Potencial</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {isLoading && (
            <tr>
              <td colSpan={5}><LoadingSpinner /></td>
            </tr>
          )}
          {error && (
            <tr>
              <td colSpan={5} className="p-4">
                <ErrorAlert message={error.message} onRetry={onRetry} />
              </td>
            </tr>
          )}
          {data?.map((d, i) => (
            <tr
              key={d.codDepto}
              onClick={() => handleClick(d.codDepto)}
              className={`animate-fade-in cursor-pointer transition-colors hover:bg-gray-50 ${
                highlightedDepto === d.codDepto ? 'bg-primary-50/60' : ''
              }`}
              style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
            >
              <td className="px-4 py-2.5 text-sm font-medium text-gray-900">{d.nombre}</td>
              <td className="px-4 py-2.5 text-right text-sm tabular-nums text-gray-600">
                {d.totalMesas.toLocaleString('es-CO')}
              </td>
              <td className="px-4 py-2.5 text-right text-sm tabular-nums text-gray-600">
                {d.mesasProcesadas.toLocaleString('es-CO')}
              </td>
              <td className="px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-20 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all duration-500"
                      style={{ width: `${Math.min(d.porcentaje, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs tabular-nums text-gray-500">{d.porcentaje.toFixed(1)}%</span>
                </div>
              </td>
              <td className="px-4 py-2.5 text-right text-sm tabular-nums text-gray-600">
                {d.potencialTotal.toLocaleString('es-CO')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
