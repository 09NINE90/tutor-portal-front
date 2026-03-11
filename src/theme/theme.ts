import {createTheme} from '@mui/material/styles';
import {Montserrat} from 'next/font/google';

export const montserrat = Montserrat({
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
        mode: 'light',
        primary: {
            main: '#6C5B7B',  // Лавандово-серый
            light: '#9B88AA',
            dark: '#40314E',
        },
        secondary: {
            main: '#F8A5A5',  // Пудрово-розовый
            light: '#FFD7D7',
            dark: '#C37575',
        },
        error: {
            main: '#E08989',
            light: '#FFB9B9',
            dark: '#AD5B5B',
        },
        warning: {
            main: '#FAD0A8',  // Персиковый
            light: '#FFFFDA',
            dark: '#C69F78',
        },
        info: {
            main: '#4891af',  // Небесный
            light: '#DAFFFF',
            dark: '#779FB3',
        },
        success: {
            main: '#B0D0B0',  // Мятный
            light: '#E2FFE2',
            dark: '#809F80',
        },
        background: {
            default: '#FAFAFA',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#3D3D3D',
            secondary: '#707070',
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
        fontFamily: montserrat.style.fontFamily,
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
        MuiOutlinedInput: {
            styleOverrides: {
                input: {
                    '&[type=number]': {
                        MozAppearance: 'textfield',
                        '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
                            WebkitAppearance: 'none',
                            margin: 0
                        }
                    }
                }
            }
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    fontFamily: montserrat.style.fontFamily,
                    fontWeight: 300,
                    fontSize: '0.8rem',
                    padding: '6px 8px',
                    borderRadius: '4px',
                    maxWidth: '300px',
                },
            },
            defaultProps: {
                placement: 'top-start',
                arrow: true,
                enterDelay: 500,
                leaveDelay: 200,
            },
        },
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
                    boxShadow: '0 4px 20px 0 rgba(0,0,0,0.4)',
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