
import { ColorInfo } from '../types';

export const hexToRgb = (hex: string): [number, number, number] | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16)
  ] : null;
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
};

export const generateTints = (baseHex: string, steps: number): ColorInfo[] => {
  const rgb = hexToRgb(baseHex);
  if (!rgb) return [];
  
  const tints: ColorInfo[] = [];
  const [r, g, b] = rgb;

  for (let i = 0; i <= steps; i++) {
    const weight = i / steps;
    const nr = r + (255 - r) * weight;
    const ng = g + (255 - g) * weight;
    const nb = b + (255 - b) * weight;
    tints.push({
      hex: rgbToHex(nr, ng, nb),
      weight: Math.round(weight * 100)
    });
  }

  return tints.reverse(); // Start from lightest
};

export const generateShades = (baseHex: string, steps: number): ColorInfo[] => {
  const rgb = hexToRgb(baseHex);
  if (!rgb) return [];
  
  const shades: ColorInfo[] = [];
  const [r, g, b] = rgb;

  for (let i = 0; i <= steps; i++) {
    const weight = i / steps;
    const nr = r * (1 - weight);
    const ng = g * (1 - weight);
    const nb = b * (1 - weight);
    shades.push({
      hex: rgbToHex(nr, ng, nb),
      weight: Math.round(weight * 100)
    });
  }

  return shades; // Start from base to darkest
};

export const isValidHex = (hex: string): boolean => {
  return /^#([A-Fa-f0-9]{3}){1,2}$/.test(hex);
};

export const getContrastColor = (hex: string): string => {
  const rgb = hexToRgb(hex);
  if (!rgb) return 'black';
  const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
  return brightness > 125 ? 'black' : 'white';
};
