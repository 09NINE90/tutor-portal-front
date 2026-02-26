import {createTheme} from '@mui/material/styles';
import {montserrat} from "@theme/theme";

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


export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#9B8AAC',  // Мягкий лавандовый
            light: '#CCBADE',
            dark: '#6C5D7C',
        },
        secondary: {
            main: '#FAC0C0',  // Пудровый
            light: '#FFF2F2',
            dark: '#C78F8F',
        },
        error: {
            main: '#E0A5A5',
            light: '#FFD6D6',
            dark: '#AD7676',
        },
        warning: {
            main: '#FAE0C0',
            light: '#FFFFF2',
            dark: '#C6AE8F',
        },
        info: {
            main: '#C0E0F0',
            light: '#F2FFFF',
            dark: '#8FAEC0',
        },
        success: {
            main: '#C0E0C0',
            light: '#F2FFF2',
            dark: '#8FAD8F',
        },
        background: {
            default: '#1A1A1A',
            paper: '#2A2A2A',
        },
        text: {
            primary: '#F0F0F0',
            secondary: '#B0B0B0',
        },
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
