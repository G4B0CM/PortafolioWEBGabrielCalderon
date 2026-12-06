// Paleta Noir (MARCA.md) como tema de Astryx. Cada par es [claro, oscuro].
// Después de editar: npm run theme
import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';

export const noirTheme = defineTheme({
  name: 'noir',
  extends: neutralTheme,
  typography: {
    body: { family: 'Clear Sans', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'League Spartan', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
  },
  tokens: {
    '--color-background-body': ['#FAFAF7', '#0A0A0B'],
    '--color-background-surface': ['#FFFFFF', '#161618'],
    '--color-background-card': ['#FFFFFF', '#161618'],
    '--color-background-popover': ['#FFFFFF', '#161618'],
    '--color-background-muted': ['#F1F2EC', '#111113'],
    '--color-border': ['#E1E3D8', '#26272A'],
    '--color-border-emphasized': ['#8E9188', '#6E716A'],
    '--color-text-primary': ['#0B0B0C', '#F4F5F0'],
    '--color-text-secondary': ['#4B4E46', '#A6A9A1'],
    '--color-icon-primary': ['#0B0B0C', '#F4F5F0'],
    '--color-accent': ['#0B0B0C', '#C6FF3D'],
    '--color-on-accent': ['#C6FF3D', '#0A0A0B'],
    '--color-text-accent': ['#3A6A00', '#C6FF3D'],
    '--color-icon-accent': ['#3A6A00', '#C6FF3D'],
    '--color-signal': ['#00707F', '#22E1F0'],
    '--radius-element': '10px',
    '--radius-container': '18px',
  },
});
