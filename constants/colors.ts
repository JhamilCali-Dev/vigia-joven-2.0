// Paleta de colores para VIGÍA JOVEN 2.0
export const Colors = {
  // Colores principales según la paleta proporcionada
  primaryPurple: '#7A37A5',     // Púrpura Vibrante - Fondo principal y elementos de marca
  lightViolet: '#A182D2',       // Violeta Claro - Botones de navegación y degradados suaves
  amberYellow: '#FFB800',       // Amarillo Ámbar - Recuadro de énfasis
  pureWhite: '#FFFFFF',         // Blanco Puro - Logotipo, textos principales
  
  // Colores adicionales para la aplicación
  background: '#F8F9FA',
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textLight: '#999999',
  success: '#4CAF50',
  warning: '#FF9800',
  danger: '#F44336',
  info: '#2196F3',
  
  // Gradientes
  gradientPrimary: ['#7A37A5', '#A182D2'],
  gradientSecondary: ['#FFB800', '#FFD54F'],
  gradientLight: ['#FFFFFF', '#F8F9FA'],
  
  // Estados
  disabled: '#E0E0E0',
  border: '#DDDDDD',
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Modo seguro (incógnito)
  safeBackground: '#121212',
  safeText: '#E0E0E0',
  safeBorder: '#333333',
} as const;

export type ColorType = keyof typeof Colors;