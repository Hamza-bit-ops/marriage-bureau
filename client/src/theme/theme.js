import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#6D28D9' },
    secondary: { main: '#0EA5E9' },
    background: { default: '#0B1020', paper: 'rgba(255,255,255,0.06)' },
    text: { primary: '#E5E7EB', secondary: '#B6C2D1' },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'].join(','),
  },
  components: {
    MuiContainer: {
      defaultProps: { disableGutters: true },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        variant: 'outlined',
        size: 'medium',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.04)',
        },
        notchedOutline: {
          borderColor: 'rgba(148, 163, 184, 0.20)',
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'rgba(226,232,240,0.85)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(148, 163, 184, 0.16)',
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
  },
});

