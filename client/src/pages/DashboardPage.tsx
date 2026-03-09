import { useState, useCallback } from 'react';
import { TableProperties, CheckCircle2, TrendingUp } from 'lucide-react';
import type { TipoE14 } from '../types/api.ts';
import { useResumen, useDepartamentos, useDepartamentosAllTipos } from '../hooks/useCobertura.ts';
import StatCard from '../components/StatCard.tsx';
import SkeletonCard from '../components/SkeletonCard.tsx';
import ErrorAlert from '../components/ErrorAlert.tsx';
import ColombiaMap from '../components/map/ColombiaMap.tsx';
import MapTooltip from '../components/map/MapTooltip.tsx';
import MapLegend from '../components/map/MapLegend.tsx';
import FilterPanel from '../components/dashboard/FilterPanel.tsx';
import DepartmentDetailCard from '../components/dashboard/DepartmentDetailCard.tsx';
import DepartamentosTable from '../components/dashboard/DepartamentosTable.tsx';
import RecentActivity from '../components/dashboard/RecentActivity.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';

export default function DashboardPage() {
  const [tipo, setTipo] = useState<TipoE14 | undefined>(undefined);
  const [hoveredDepto, setHoveredDepto] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const resumen = useResumen(tipo);
  const departamentos = useDepartamentos(tipo);
  const allTipos = useDepartamentosAllTipos();

  const hoveredData = hoveredDepto
    ? allTipos.data?.find((d) => d.codDepto === hoveredDepto) ?? null
    : null;

  const handleMapHover = useCallback(
    (codDepto: number | null, pos: { x: number; y: number }) => {
      setHoveredDepto(codDepto);
      setTooltipPos(pos);
    },
    [],
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Cobertura Nacional</h2>
        <p className="text-sm text-gray-500">Resumen del procesamiento de formularios E-14</p>
      </div>

      {/* Stats cards */}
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
          <StatCard
            label="Total Mesas"
            value={resumen.data.totalMesas}
            icon={TableProperties}
            color="primary"
            delay={0}
          />
          <StatCard
            label="Mesas Procesadas"
            value={resumen.data.mesasProcesadas}
            icon={CheckCircle2}
            color="green"
            delay={100}
          />
          <StatCard
            label="Porcentaje"
            value={resumen.data.porcentaje}
            decimals={2}
            format={(v) => `${v}%`}
            icon={TrendingUp}
            color="amber"
            delay={200}
          />
        </div>
      ) : null}

      {/* Main grid: filters | map | detail */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr_260px]">
        <FilterPanel tipo={tipo} onTipoChange={setTipo} />

        <div className="relative">
          {allTipos.isLoading && <LoadingSpinner />}
          {allTipos.error && (
            <ErrorAlert
              message={String(allTipos.error)}
              onRetry={() => window.location.reload()}
            />
          )}
          <ColombiaMap
            departamentos={allTipos.data}
            hoveredDepto={hoveredDepto}
            onHover={handleMapHover}
          />
          <MapLegend />
          <MapTooltip
            depto={hoveredData}
            position={tooltipPos}
            visible={hoveredDepto !== null}
          />
        </div>

        <DepartmentDetailCard depto={hoveredData} />
      </div>

      {/* Departamentos table */}
      <DepartamentosTable
        data={departamentos.data}
        isLoading={departamentos.isLoading}
        error={departamentos.error}
        onRetry={() => departamentos.refetch()}
        highlightedDepto={hoveredDepto}
      />

      {/* Recent activity */}
      <RecentActivity />
    </div>
  );
}
