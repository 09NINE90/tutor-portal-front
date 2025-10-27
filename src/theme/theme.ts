import {createTheme} from '@mui/material/styles';
import {Raleway} from 'next/font/google';

export const raleway = Raleway({
    weight: ['300', '400', '500', '600', '700', '800'],
    style: ['normal', 'italic'],
    subsets: ['latin', 'cyrillic'],
    display: 'swap',
});

declare module '@mui/material/styles' {
    interface Palette {
        example: Palette['primary'];
    }
    interface PaletteOptions {
        example?: PaletteOptions['primary'];
    }
}

declare module '@mui/material/Button' {
    interface ButtonPropsColorOverrides {
        example: true;
    }
}

export const theme = createTheme({
    palette: {
        primary: {
            main: '#7986cb', // Мягкий лавандовый
            light: '#aab6fe',
            dark: '#49599a',
        },
        secondary: {
            main: '#4db6ac', // Мягкий бирюзовый
            light: '#82e9de',
            dark: '#00867d',
        },
        error: {
            main: '#e57373', // Приглушенный красный
            light: '#ffa4a2',
            dark: '#af4448',
        },
        warning: {
            main: '#ffd54f', // Светлый янтарь
            light: '#ffff81',
            dark: '#c8a415',
        },
        info: {
            main: '#64b5f6', // Небесно-голубой
            light: '#9be7ff',
            dark: '#2286c3',
        },
        success: {
            main: '#81c784', // Мятный зеленый
            light: '#b2fab4',
            dark: '#519657',
        },
        background: {
            default: '#fce4ec', // Очень светлый розовый (теплый и нежный)
            paper: '#ffffff',
        },
        // Кастомный цвет
        example: {
            main: '#8f1d2d',
            light: '#a6404f',
            dark: '#65101c',
            contrastText: '#FFFFFF',
        }
    },
    typography: {
        fontFamily: raleway.style.fontFamily,
        h1: {
            fontSize: '3rem',
            fontWeight: 700,
        },
        h2: {
            fontSize: '2.5rem',
            fontWeight: 600,
        },
        h3: {
            fontSize: '2rem',
            fontWeight: 600,
        },
        h4: {
            fontSize: '1.75rem',
            fontWeight: 500,
        },
        h5: {
            fontSize: '1.5rem',
            fontWeight: 500,
        },
        h6: {
            fontSize: '1.25rem',
            fontWeight: 500,
        },
        subtitle1: {
            fontSize: '1rem',
            fontWeight: 400,
        },
        subtitle2: {
            fontSize: '0.875rem',
            fontWeight: 400,
        },
        body1: {
            fontSize: '1rem',
            fontWeight: 400,
            lineHeight: 1.6,
        },
        body2: {
            fontSize: '0.875rem',
            fontWeight: 400,
            lineHeight: 1.5,
        },
        button: {
            fontWeight: 600,
            textTransform: 'none' as const,
        },
        caption: {
            fontSize: '0.75rem',
            fontWeight: 300,
        },
        overline: {
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase' as const,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none' as const,
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 4px 20px 0 rgba(0,0,0,0.1)',
                },
            },
        },
        MuiButtonBase: {
            defaultProps: {
                disableRipple: true,
            }
        },
        MuiIconButton: {
            defaultProps: {
                disableRipple: true,
            }
        },
    },
});