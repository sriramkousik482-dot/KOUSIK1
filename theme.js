import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          // green-blue mixed diagonal gradient
          background: 'linear-gradient(135deg, #e6fffa 0%, #b2f5ea 25%, #81e6d9 50%, #67c6ff 75%, #e6f2ff 100%)',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
          // ensure text contrast
          color: '#04323a',
        },
      },
    },
  },
});

export default theme;