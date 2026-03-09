import { Link } from 'react-router-dom';
import { Vote, ChevronRight, Inbox } from 'lucide-react';
import { usePartidos } from '../hooks/useCobertura.ts';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import ErrorAlert from '../components/ErrorAlert.tsx';

export default function PartidosPage() {
  const { data: partidos, isLoading, error, refetch } = usePartidos();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Partidos Políticos</h2>
        <p className="text-sm text-gray-500">
          Selecciona un partido para ver su cobertura de E-14 por departamento.
        </p>
      </div>

      {isLoading && <LoadingSpinner />}
      {error && <ErrorAlert message={error.message} onRetry={() => refetch()} />}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {partidos?.map((partido, i) => (
          <Link
            key={partido}
            to={`/partidos/${encodeURIComponent(partido)}`}
            className="animate-fade-in group flex items-center gap-4 rounded-lg border border-gray-100 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 transition-colors group-hover:bg-primary-100">
              <Vote size={18} className="text-primary-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold text-gray-900 transition-colors group-hover:text-primary-700">
                {partido}
              </h3>
              <p className="text-xs text-gray-500">Ver cobertura por departamento</p>
            </div>
            <ChevronRight size={16} className="shrink-0 text-gray-300 transition-colors group-hover:text-primary-500" />
          </Link>
        ))}
      </div>

      {partidos && partidos.length === 0 && (
        <div className="flex flex-col items-center py-12">
          <Inbox size={40} className="mb-3 text-gray-300" />
          <p className="text-sm text-gray-400">No hay partidos procesados todavía.</p>
        </div>
      )}
    </div>
  );
}
