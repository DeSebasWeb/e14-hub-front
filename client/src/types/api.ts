export enum TipoE14 {
  SENADO = 'SENADO',
  CAMARA = 'CAMARA',
  PRESIDENTE = 'PRESIDENTE',
}

export interface ResumenGeneral {
  totalMesas: number;
  mesasProcesadas: number;
  porcentaje: number;
}

export interface DepartamentoCobertura {
  codDepto: number;
  nombre: string;
  totalMesas: number;
  mesasProcesadas: number;
  porcentaje: number;
  potencialTotal: number;
}

export interface DepartamentoMapData {
  codDepto: number;
  nombre: string;
  totalMesas: number;
  senado: { mesasProcesadas: number; porcentaje: number };
  camara: { mesasProcesadas: number; porcentaje: number };
  presidente: { mesasProcesadas: number; porcentaje: number };
  porcentajeGeneral: number;
}

export interface MunicipioCobertura {
  codDepto: number;
  codMipio: number;
  nomDepto: string;
  nomMipio: string;
  totalMesas: number;
  mesasProcesadas: number;
  porcentaje: number;
}

export interface ZonaCobertura {
  codDepto: number;
  codMipio: number;
  codZona: number;
  nomDepto: string;
  nomMipio: string;
  totalMesas: number;
  mesasProcesadas: number;
  porcentaje: number;
}

export interface PuestoCobertura {
  idDivipol: number;
  codDepto: number;
  codMipio: number;
  codZona: number;
  codPuesto: string;
  nomDepto: string;
  nomMipio: string;
  nomPuesto: string;
  totalMesas: number;
  mesasProcesadas: number;
  porcentaje: number;
  direccion: string;
}

export interface MesaDetalle {
  mesaId: number;
  numeroMesa: number;
  tipo: string;
  e14Name: string;
  estado: string;
  recibidoAt: string;
}

export interface E14Procesado {
  id: number;
  e14Name: string;
  tipo: string;
  estado: string;
  codDepto: number;
  nomDepto: string;
  codMipio: number;
  nomMipio: string;
  numeroMesa: number;
  recibidoAt: string;
  partido?: string;
}
