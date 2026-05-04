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
            main: '#3CB37A',   // Сочный нефрит (светится на темном)
            light: '#7AE0A8',  // Яркий акцент
            dark: '#237B51',   // Для глубины
        },
        secondary: {
            main: '#F0C45A',   // Теплое золото (не лимонное)
            light: '#FFE299',
            dark: '#C4922E',
        },
        error: {
            main: '#E08472',   // Приглушенный коралл
            light: '#FFB5A5',
            dark: '#AA5341',
        },
        warning: {
            main: '#F5BC82',   // Мягкий янтарь
            light: '#FFE0B3',
            dark: '#C18236',
        },
        info: {
            main: '#60B0C2',   // Спокойная бирюза
            light: '#AEE4F2',
            dark: '#328096',
        },
        success: {
            main: '#67B887',   // Мятно-зеленый
            light: '#B0E8C8',
            dark: '#3C8060',
        },
        background: {
            default: '#111A16', // Очень темный зеленовато-черный (не чистый #000)
            paper: '#1E2A24',   // Карточки чуть светлее, с оттенком леса
        },
        text: {
            primary: '#EDF2EF', // Почти белый с легчайшим зеленым
            secondary: '#A8B8B0',
            disabled: '#5F6F67',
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
