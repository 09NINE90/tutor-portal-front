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
            main: '#60ad5e',
            light: '#8fd083',
            dark: '#2e7d32',
        },
        secondary: {
            main: '#ffbb93',
            light: '#ffd7b3',
            dark: '#ff8a65',
        },
        error: {
            main: '#ff784e',
            light: '#ff9d7a',
            dark: '#d84315',
        },
        warning: {
            main: '#ffc046',
            light: '#ffcd70',
            dark: '#ff8f00',
        },
        info: {
            main: '#4ebaaa',
            light: '#6fd1c5',
            dark: '#00897b',
        },
        success: {
            main: '#99d066',
            light: '#b4e28b',
            dark: '#689f38',
        },
        background: {
            default: '#0d1117',
            paper: '#161b22',
        },
        text: {
            primary: '#e0e0e0',
            secondary: '#b0b0b0',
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
