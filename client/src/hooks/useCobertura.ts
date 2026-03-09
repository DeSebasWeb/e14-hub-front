import { useState, useEffect } from 'react';
import { useQuery, useQueries } from '@tanstack/react-query';
import { TipoE14 } from '../types/api.ts';
import type { DepartamentoCobertura, DepartamentoMapData } from '../types/api.ts';
import {
  getResumen,
  getDepartamentos,
  getMunicipios,
  getZonas,
  getPuestos,
  getMesas,
  buscarPuestos,
  getProcesados,
  getPartidos,
  getPartidoResumen,
  getPartidoDepartamentos,
  getPartidoMunicipios,
} from '../services/coberturaService.ts';

// --- Cobertura global ---

export function useResumen(tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'resumen', tipo],
    queryFn: () => getResumen(tipo),
    staleTime: 30_000,
  });
}

export function useDepartamentos(tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'departamentos', tipo],
    queryFn: () => getDepartamentos(tipo),
    staleTime: 30_000,
  });
}

export function useMunicipios(codDepto: number | undefined, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'municipios', codDepto, tipo],
    queryFn: () => getMunicipios(codDepto!, tipo),
    staleTime: 30_000,
    enabled: codDepto != null,
  });
}

export function useZonas(codDepto: number | undefined, codMipio: number | undefined, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'zonas', codDepto, codMipio, tipo],
    queryFn: () => getZonas(codDepto!, codMipio!, tipo),
    staleTime: 30_000,
    enabled: codDepto != null && codMipio != null,
  });
}

export function usePuestos(codDepto: number | undefined, codMipio: number | undefined, codZona: number | undefined, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'puestos', codDepto, codMipio, codZona, tipo],
    queryFn: () => getPuestos(codDepto!, codMipio!, codZona!, tipo),
    staleTime: 30_000,
    enabled: codDepto != null && codMipio != null && codZona != null,
  });
}

export function useMesas(puestoId: number | undefined, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'mesas', puestoId, tipo],
    queryFn: () => getMesas(puestoId!, tipo),
    staleTime: 30_000,
    enabled: puestoId != null,
  });
}

export function useBuscarPuestos(query: string, tipo?: TipoE14) {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  return useQuery({
    queryKey: ['cobertura', 'buscar', debouncedQuery, tipo],
    queryFn: () => buscarPuestos(debouncedQuery, tipo),
    staleTime: 60_000,
    enabled: debouncedQuery.length >= 2,
  });
}

export function useProcesados(tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'procesados', tipo],
    queryFn: () => getProcesados(tipo),
    staleTime: 30_000,
  });
}

// --- Map data (merged all tipos) ---

function mergeDepartamentos(
  senado: DepartamentoCobertura[],
  camara: DepartamentoCobertura[],
  presidente: DepartamentoCobertura[],
): DepartamentoMapData[] {
  const senadoMap = new Map(senado.map((d) => [d.codDepto, d]));
  const camaraMap = new Map(camara.map((d) => [d.codDepto, d]));
  const presidenteMap = new Map(presidente.map((d) => [d.codDepto, d]));

  const allCodes = new Set([
    ...senado.map((d) => d.codDepto),
    ...camara.map((d) => d.codDepto),
    ...presidente.map((d) => d.codDepto),
  ]);

  return Array.from(allCodes)
    .map((code) => {
      const s = senadoMap.get(code);
      const c = camaraMap.get(code);
      const p = presidenteMap.get(code);
      const ref = s ?? c ?? p;

      const porcentajes = [s?.porcentaje, c?.porcentaje, p?.porcentaje].filter(
        (v): v is number => v != null,
      );
      const porcentajeGeneral =
        porcentajes.length > 0
          ? porcentajes.reduce((a, b) => a + b, 0) / porcentajes.length
          : 0;

      return {
        codDepto: code,
        nombre: ref?.nombre ?? `Depto ${code}`,
        totalMesas: ref?.totalMesas ?? 0,
        senado: { mesasProcesadas: s?.mesasProcesadas ?? 0, porcentaje: s?.porcentaje ?? 0 },
        camara: { mesasProcesadas: c?.mesasProcesadas ?? 0, porcentaje: c?.porcentaje ?? 0 },
        presidente: { mesasProcesadas: p?.mesasProcesadas ?? 0, porcentaje: p?.porcentaje ?? 0 },
        porcentajeGeneral,
      };
    })
    .sort((a, b) => a.codDepto - b.codDepto);
}

export function useDepartamentosAllTipos() {
  const results = useQueries({
    queries: [
      { queryKey: ['cobertura', 'departamentos', TipoE14.SENADO], queryFn: () => getDepartamentos(TipoE14.SENADO), staleTime: 30_000 },
      { queryKey: ['cobertura', 'departamentos', TipoE14.CAMARA], queryFn: () => getDepartamentos(TipoE14.CAMARA), staleTime: 30_000 },
      { queryKey: ['cobertura', 'departamentos', TipoE14.PRESIDENTE], queryFn: () => getDepartamentos(TipoE14.PRESIDENTE), staleTime: 30_000 },
    ],
  });

  const isLoading = results.some((r) => r.isLoading);
  const error = results.find((r) => r.error)?.error ?? null;
  const data: DepartamentoMapData[] | undefined =
    !isLoading && !error && results.every((r) => r.data)
      ? mergeDepartamentos(results[0].data!, results[1].data!, results[2].data!)
      : undefined;

  return { data, isLoading, error };
}

// --- Partidos ---

export function usePartidos() {
  return useQuery({
    queryKey: ['cobertura', 'partidos'],
    queryFn: getPartidos,
    staleTime: 60_000,
  });
}

export function usePartidoResumen(partido: string, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'partido', partido, 'resumen', tipo],
    queryFn: () => getPartidoResumen(partido, tipo),
    staleTime: 30_000,
    enabled: !!partido,
  });
}

export function usePartidoDepartamentos(partido: string, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'partido', partido, 'departamentos', tipo],
    queryFn: () => getPartidoDepartamentos(partido, tipo),
    staleTime: 30_000,
    enabled: !!partido,
  });
}

export function usePartidoMunicipios(partido: string, codDepto: number | undefined, tipo?: TipoE14) {
  return useQuery({
    queryKey: ['cobertura', 'partido', partido, 'municipios', codDepto, tipo],
    queryFn: () => getPartidoMunicipios(partido, codDepto!, tipo),
    staleTime: 30_000,
    enabled: !!partido && codDepto != null,
  });
}
