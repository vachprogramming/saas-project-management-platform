import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#4f46e5', // Royal Indigo
    },
    background: {
      default: '#0b0f19', // Deep Space Black
      paper: '#111827',   // Slate gray panels
    },
    text: {
      primary: '#f3f4f6',
      secondary: '#9ca3af',
    },
  },
  typography: {
    fontFamily: '__Inter_Helvetica_Arial_sans-serif',
    button: {
      textTransform: 'none', // Disables old-school forced uppercase text
    },
  },
});