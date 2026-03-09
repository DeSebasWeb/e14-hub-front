import type { ColombiaGeoJSON } from '../types/geo.ts';

let cached: ColombiaGeoJSON | null = null;

export async function loadColombiaGeo(): Promise<ColombiaGeoJSON> {
  if (cached) return cached;
  const res = await fetch('/data/colombia-departments.geo.json');
  if (!res.ok) throw new Error('Failed to load Colombia map data');
  cached = (await res.json()) as ColombiaGeoJSON;
  return cached;
}
