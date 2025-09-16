import { createTheme } from '@mui/material/styles';
import { customColors } from './colors';

// Module augmentation for TypeScript
declare module '@mui/material/styles' {
  interface Palette {
    custom: typeof customColors;
  }
  interface PaletteOptions {
    custom?: typeof customColors;
  }
}

declare module '@mui/material/styles' {
  interface Theme {
    gradients: {
      plus: string;
    };
  }
  interface ThemeOptions {
    gradients?: {
      plus?: string;
    };
  }
}

export const theme = createTheme({
  palette: {
    custom: customColors,
  },
  gradients: {
    plus: 'linear-gradient(169.7deg, #DD2A7B 1.49%, #9747FF 42.07%, #334CCA 99.84%)',
  },
});