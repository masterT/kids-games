/** Palette neutre (gris) : point de départ de chaque jeu avant d'avoir un style. */
export interface Palette {
  background: string;
  surface: string;
  surfaceShadow: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  fontFamily: string;
}

export const NEUTRAL: Palette = {
  background: '#F2F2F2',
  surface: '#FFFFFF',
  surfaceShadow: '#CCCCCC',
  text: '#222222',
  textMuted: '#666666',
  primary: '#444444',
  primaryText: '#FFFFFF',
  fontFamily: 'system-ui, sans-serif',
};
