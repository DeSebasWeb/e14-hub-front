import type {
  ResumenGeneral,
  DepartamentoCobertura,
  MunicipioCobertura,
  ZonaCobertura,
  PuestoCobertura,
  MesaDetalle,
  E14Procesado,
  TipoE14,
} from '../types/api.ts';
import { apiFetch } from './apiClient.ts';

function tipoParam(tipo?: TipoE14): string {
  return tipo ? `?tipo=${tipo}` : '';
}

// --- Cobertura global ---

export async function getResumen(tipo?: TipoE14): Promise<ResumenGeneral> {
  return apiFetch<ResumenGeneral>(`/api/cobertura/resumen${tipoParam(tipo)}`);
}

export async function getDepartamentos(tipo?: TipoE14): Promise<DepartamentoCobertura[]> {
  return apiFetch<DepartamentoCobertura[]>(`/api/cobertura/departamentos${tipoParam(tipo)}`);
}

export async function getMunicipios(codDepto: number, tipo?: TipoE14): Promise<MunicipioCobertura[]> {
  return apiFetch<MunicipioCobertura[]>(
    `/api/cobertura/departamentos/${codDepto}/municipios${tipoParam(tipo)}`,
  );
}

export async function getZonas(codDepto: number, codMipio: number, tipo?: TipoE14): Promise<ZonaCobertura[]> {
  return apiFetch<ZonaCobertura[]>(
    `/api/cobertura/departamentos/${codDepto}/municipios/${codMipio}/zonas${tipoParam(tipo)}`,
  );
}

export async function getPuestos(codDepto: number, codMipio: number, codZona: number, tipo?: TipoE14): Promise<PuestoCobertura[]> {
  return apiFetch<PuestoCobertura[]>(
    `/api/cobertura/departamentos/${codDepto}/municipios/${codMipio}/zonas/${codZona}/puestos${tipoParam(tipo)}`,
  );
}

export async function getMesas(puestoId: number, tipo?: TipoE14): Promise<MesaDetalle[]> {
  return apiFetch<MesaDetalle[]>(`/api/cobertura/puestos/${puestoId}/mesas${tipoParam(tipo)}`);
}

export async function buscarPuestos(q: string, tipo?: TipoE14): Promise<PuestoCobertura[]> {
  const params = new URLSearchParams({ q });
  if (tipo) params.set('tipo', tipo);
  return apiFetch<PuestoCobertura[]>(`/api/cobertura/buscar?${params}`);
}

export async function getProcesados(tipo?: TipoE14): Promise<E14Procesado[]> {
  return apiFetch<E14Procesado[]>(`/api/cobertura/procesados${tipoParam(tipo)}`);
}

// --- Partidos ---

export async function getPartidos(): Promise<string[]> {
  return apiFetch<string[]>('/api/cobertura/partidos');
}

export async function getPartidoResumen(partido: string, tipo?: TipoE14): Promise<ResumenGeneral> {
  return apiFetch<ResumenGeneral>(
    `/api/cobertura/partido/${encodeURIComponent(partido)}/resumen${tipoParam(tipo)}`,
  );
}

export async function getPartidoDepartamentos(partido: string, tipo?: TipoE14): Promise<DepartamentoCobertura[]> {
  return apiFetch<DepartamentoCobertura[]>(
    `/api/cobertura/partido/${encodeURIComponent(partido)}/departamentos${tipoParam(tipo)}`,
  );
}

export async function getPartidoMunicipios(partido: string, codDepto: number, tipo?: TipoE14): Promise<MunicipioCobertura[]> {
  return apiFetch<MunicipioCobertura[]>(
    `/api/cobertura/partido/${encodeURIComponent(partido)}/departamento/${codDepto}/municipios${tipoParam(tipo)}`,
  );
}
