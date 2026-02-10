
export interface ColorInfo {
  hex: string;
  weight: number;
}

export interface SavedColor {
  hex: string;
  id: string;
}

export enum VariationType {
  TINTS = 'TINTS',
  SHADES = 'SHADES'
}
