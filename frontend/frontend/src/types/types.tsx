export type Marca = {
  id: number;
  nombre: string;
};

export type Bus = {
  id: number;
  numeroBus: number;
  placa: string;
  fechaCreacion: string;
  caracteristicas: string;
  marca: Marca;
  estado: string;
};
