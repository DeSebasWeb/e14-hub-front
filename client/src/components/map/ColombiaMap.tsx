import { useCallback, useRef } from 'react';
import type { Feature, Geometry } from 'geojson';
import type { DepartamentoMapData } from '../../types/api.ts';
import type { DepartmentProperties } from '../../types/geo.ts';
import { useColombiaGeo } from '../../hooks/useColombiaMap.ts';
import { useMapProjection } from './useMapProjection.ts';
import LoadingSpinner from '../LoadingSpinner.tsx';

/**
 * Mapping from GeoJSON DANE department codes to the internal divipol codDepto
 * used by the e14-hub backend API.
 */
const DANE_TO_DIVIPOL: Record<number, number> = {
  5: 1,   // ANTIOQUIA
  8: 3,   // ATLANTICO
  13: 5,  // BOLIVAR
  15: 7,  // BOYACA
  17: 9,  // CALDAS
  19: 11, // CAUCA
  20: 12, // CESAR
  23: 13, // CORDOBA
  25: 15, // CUNDINAMARCA
  11: 16, // BOGOTA D.C.
  27: 17, // CHOCO
  41: 19, // HUILA
  47: 21, // MAGDALENA
  52: 23, // NARIÑO
  66: 24, // RISARALDA
  54: 25, // NORTE DE SANTANDER
  63: 26, // QUINDIO
  68: 27, // SANTANDER
  70: 28, // SUCRE
  73: 29, // TOLIMA
  76: 31, // VALLE
  81: 40, // ARAUCA
  18: 44, // CAQUETA
  85: 46, // CASANARE
  44: 48, // LA GUAJIRA
  94: 50, // GUAINIA
  50: 52, // META
  95: 54, // GUAVIARE
  88: 56, // SAN ANDRES
  91: 60, // AMAZONAS
  86: 64, // PUTUMAYO
  97: 68, // VAUPES
  99: 72, // VICHADA
};

function getHeatColor(pct: number): string {
  const t = Math.max(0, Math.min(1, pct / 100));
  // Monochromatic blue: #e8edf5 (0%) → #7b9bd4 (50%) → #1e3a6e (100%)
  const r = Math.round(232 - t * (232 - 30));
  const g = Math.round(237 - t * (237 - 58));
  const b = Math.round(245 - t * (245 - 110));
  return `rgb(${r},${g},${b})`;
}

interface ColombiaMapProps {
  departamentos?: DepartamentoMapData[];
  hoveredDepto: number | null;
  onHover: (codDepto: number | null, pos: { x: number; y: number }) => void;
  onClick?: (codDepto: number) => void;
}

const MAP_WIDTH = 500;
const MAP_HEIGHT = 580;

export default function ColombiaMap({ departamentos, hoveredDepto, onHover, onClick }: ColombiaMapProps) {
  const { data: geo, isLoading } = useColombiaGeo();
  const { pathGenerator } = useMapProjection(MAP_WIDTH, MAP_HEIGHT);
  const svgRef = useRef<SVGSVGElement>(null);

  const dataMap = new Map(departamentos?.map((d) => [d.codDepto, d]));

  const handleMouseEnter = useCallback(
    (codDepto: number, e: React.MouseEvent) => {
      onHover(codDepto, { x: e.clientX, y: e.clientY });
    },
    [onHover],
  );

  const handleMouseMove = useCallback(
    (codDepto: number, e: React.MouseEvent) => {
      onHover(codDepto, { x: e.clientX, y: e.clientY });
    },
    [onHover],
  );

  const handleMouseLeave = useCallback(() => {
    onHover(null, { x: 0, y: 0 });
  }, [onHover]);

  if (isLoading) return <LoadingSpinner />;
  if (!geo) return null;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className="mx-auto w-full max-w-[500px]"
    >
      <defs>
        <filter id="glow">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#4263eb" floodOpacity="0.4" />
        </filter>
      </defs>
      {geo.features.map((feature: Feature<Geometry, DepartmentProperties>) => {
        const daneCode = Number(feature.properties.DPTO);
        const codDepto = DANE_TO_DIVIPOL[daneCode] ?? daneCode;
        const d = pathGenerator(feature);
        if (!d) return null;

        const deptoData = dataMap.get(codDepto);
        const fill = deptoData ? getHeatColor(deptoData.porcentajeGeneral) : '#f1f3f5';
        const isHovered = hoveredDepto === codDepto;

        return (
          <path
            key={codDepto}
            d={d}
            fill={fill}
            stroke={isHovered ? '#4263eb' : '#fff'}
            strokeWidth={isHovered ? 1.8 : 0.5}
            filter={isHovered ? 'url(#glow)' : undefined}
            className="cursor-pointer transition-[fill,stroke,stroke-width] duration-200"
            onMouseEnter={(e) => handleMouseEnter(codDepto, e)}
            onMouseMove={(e) => handleMouseMove(codDepto, e)}
            onMouseLeave={handleMouseLeave}
            onClick={() => onClick?.(codDepto)}
          />
        );
      })}
    </svg>
  );
}
