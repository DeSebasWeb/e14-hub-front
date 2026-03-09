import type { FeatureCollection, Geometry } from 'geojson';

export interface DepartmentProperties {
  DPTO: string;       // DANE department code (e.g. "05" for Antioquia)
  NOMBRE_DPT: string; // Department name (e.g. "ANTIOQUIA")
}

export type ColombiaGeoJSON = FeatureCollection<Geometry, DepartmentProperties>;
