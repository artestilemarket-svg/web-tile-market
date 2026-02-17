
export enum FloorStyle {
  WOOD = 'Madera',
  STONE = 'Piedra',
  CERAMIC = 'Cerámica',
  VINYL = 'Vinilo'
}

export interface AdvisorState {
  area: string;
  traffic: string;
  style: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface GeminiResponse {
  imageUrl: string;
  text?: string;
}
