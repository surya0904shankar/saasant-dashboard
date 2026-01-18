import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#16DB65', // Modern Green
            light: '#4dff91',
            dark: '#0fac4b',
            contrastText: '#000000',
        },
        secondary: {
            main: '#ffffff',
        },
        background: {
            default: '#000000', // Pure Black
            paper: '#0a0a0a',   // Deep Charcoal
        },
        text: {
            primary: '#ffffff',
            secondary: '#a0a0a0',
        },
        divider: 'rgba(22, 219, 101, 0.12)',
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
        },
        h2: {
            fontWeight: 700,
        },
        h3: {
            fontWeight: 600,
        },
        button: {
            textTransform: 'none',
            fontWeight: 500,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '8px 16px',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                    border: '1px solid #e2e8f0',
                },
            },
        },
    },
});
