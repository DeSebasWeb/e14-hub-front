import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, TableProperties, CheckCircle2, TrendingUp } from 'lucide-react';
import type { TipoE14 } from '../types/api.ts';
import { useMunicipios } from '../hooks/useCobertura.ts';
import StatCard from '../components/StatCard.tsx';
import SkeletonCard from '../components/SkeletonCard.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import ErrorAlert from '../components/ErrorAlert.tsx';
import FilterPanel from '../components/dashboard/FilterPanel.tsx';
import MunicipiosTable from '../components/drilldown/MunicipiosTable.tsx';

export default function DepartamentoPage() {
  const { codDepto } = useParams<{ codDepto: string }>();
  const codDeptoNum = codDepto ? Number(codDepto) : undefined;
  const [tipo, setTipo] = useState<TipoE14 | undefined>(undefined);
  const { data: municipios, isLoading, error, refetch } = useMunicipios(codDeptoNum, tipo);

  const deptoName = municipios?.[0]?.nomDepto ?? `Departamento ${codDepto}`;
  const totalMesas = municipios?.reduce((s, m) => s + m.totalMesas, 0) ?? 0;
  const totalProcesadas = municipios?.reduce((s, m) => s + m.mesasProcesadas, 0) ?? 0;
  const porcentaje = totalMesas > 0 ? (totalProcesadas / totalMesas) * 100 : 0;

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <div>
        <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-primary-600 transition-colors hover:text-primary-800">
          <ChevronLeft size={16} />
          Cobertura Nacional
        </Link>
        <h2 className="mt-1 text-lg font-semibold capitalize text-gray-900">{deptoName.toLowerCase()}</h2>
        <p className="text-sm text-gray-500">Desglose por municipio</p>
      </div>

      {/* Stats */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : municipios ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total Mesas" value={totalMesas} icon={TableProperties} color="primary" delay={0} />
          <StatCard label="Procesadas" value={totalProcesadas} icon={CheckCircle2} color="green" delay={100} />
          <StatCard label="Cobertura" value={porcentaje} decimals={2} format={(v) => `${v}%`} icon={TrendingUp} color="amber" delay={200} />
        </div>
      ) : null}

      {/* Filter + Table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr]">
        <FilterPanel tipo={tipo} onTipoChange={setTipo} />

        <div>
          {isLoading && <LoadingSpinner />}
          {error && <ErrorAlert message={error.message} onRetry={() => refetch()} />}
          {municipios && codDeptoNum != null && (
            <MunicipiosTable data={municipios} codDepto={codDeptoNum} tipo={tipo} />
          )}
        </div>
      </div>
    </div>
  );
}
