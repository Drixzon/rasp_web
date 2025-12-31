export type PropertyType = 'CASA' | 'DEPTO';

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: string;
  imageDataUrl?: string;
  createdAt: number;
}