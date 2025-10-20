import { createTheme } from '@mui/material/styles/index.js';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f50057',
    },
    background: {
      default: '#f4f4f4',
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#2f2a2c',
    },
    background: {
      default: '#292929',
    },
  },
});

export const nightTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#673ab7',
    },
    secondary: {
      main: '#ff9800',
    },
    background: {
      default: '#000000',
      paper: '#808080',
    },
  },
});
