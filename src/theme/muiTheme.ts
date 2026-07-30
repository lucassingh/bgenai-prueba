import { createTheme } from '@mui/material/styles';
import { themePalette } from '../config/theme.config';

export const muiTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: themePalette.PRIMARY,
    },
    secondary: {
      main: themePalette.SECONDARY,
    },
    background: {
      default: themePalette.BACKGROUND,
      paper: themePalette.BACKGROUND,
    },
  },
  typography: {
    fontFamily: "'Fustat', 'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
  },
});
