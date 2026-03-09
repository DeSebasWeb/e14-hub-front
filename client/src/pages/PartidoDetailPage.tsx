import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, TableProperties, CheckCircle2, TrendingUp } from 'lucide-react';
import type { TipoE14 } from '../types/api.ts';
import { usePartidoResumen, usePartidoDepartamentos } from '../hooks/useCobertura.ts';
import StatCard from '../components/StatCard.tsx';
import SkeletonCard from '../components/SkeletonCard.tsx';
import ErrorAlert from '../components/ErrorAlert.tsx';
import FilterPanel from '../components/dashboard/FilterPanel.tsx';
import DepartamentosTable from '../components/dashboard/DepartamentosTable.tsx';

export default function PartidoDetailPage() {
  const { partido } = useParams<{ partido: string }>();
  const [tipo, setTipo] = useState<TipoE14 | undefined>(undefined);

  const decodedPartido = partido ? decodeURIComponent(partido) : '';
  const resumen = usePartidoResumen(decodedPartido, tipo);
  const departamentos = usePartidoDepartamentos(decodedPartido, tipo);

  return (
    <div className="space-y-5">
      {/* Breadcrumb + title */}
      <div>
        <Link to="/partidos" className="inline-flex items-center gap-1 text-sm text-primary-600 transition-colors hover:text-primary-800">
          <ChevronLeft size={16} />
          Partidos
        </Link>
        <h2 className="mt-1 text-lg font-semibold text-gray-900">{decodedPartido}</h2>
        <p className="text-sm text-gray-500">Cobertura de E-14 por departamento</p>
      </div>

      {/* Stats */}
      {resumen.error && (
        <ErrorAlert message={resumen.error.message} onRetry={() => resumen.refetch()} />
      )}
      {resumen.isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : resumen.data ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total Mesas" value={resumen.data.totalMesas} icon={TableProperties} color="primary" delay={0} />
          <StatCard label="Mesas Procesadas" value={resumen.data.mesasProcesadas} icon={CheckCircle2} color="green" delay={100} />
          <StatCard label="Porcentaje" value={resumen.data.porcentaje} decimals={2} format={(v) => `${v}%`} icon={TrendingUp} color="amber" delay={200} />
        </div>
      ) : null}

      {/* Filter + Table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr]">
        <FilterPanel tipo={tipo} onTipoChange={setTipo} />

        <DepartamentosTable
          data={departamentos.data}
          isLoading={departamentos.isLoading}
          error={departamentos.error}
          onRetry={() => departamentos.refetch()}
        />
      </div>
    </div>
  );
}
