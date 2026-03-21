import { createTheme, type PaletteMode } from '@mui/material'

export const createAppTheme = (mode: PaletteMode) =>
  createTheme({
    direction: 'rtl',
    palette: {
      mode,
      primary: {
        main: '#8B6914',
        light: '#B89040',
        dark: '#5C4509',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#3D3025',
        light: '#6B5540',
        dark: '#1A1210',
        contrastText: '#ffffff',
      },
      background: {
        default: mode === 'light' ? '#FAF8F5' : '#1A1612',
        paper: mode === 'light' ? '#FFFFFF' : '#2A2218',
      },
    },
    typography: {
      fontFamily: '"Heebo", "Arial", sans-serif',
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 600 },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 500 },
      h6: { fontWeight: 500 },
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 50,
            padding: '10px 28px',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
      },
    },
  })
