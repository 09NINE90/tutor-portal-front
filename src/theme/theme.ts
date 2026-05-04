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
            main: '#0F6B4A',   // Благородный изумруд (темнее и сочнее)
            light: '#4CA184',  // Мятно-зеленый для ховера
            dark: '#084F36',   // Глубокий лесной
        },
        secondary: {
            main: '#E9B741',   // Золотисто-горчичный (теплый контраст)
            light: '#FFD970',  // Мягкое золото
            dark: '#B8871A',   // Приглушенный янтарь
        },
        error: {
            main: '#D6685C',   // Терракотово-красный (не кричащий)
            light: '#FF9F94',
            dark: '#A33D32',
        },
        warning: {
            main: '#F0B27A',   // Теплый персик (хорошо с зеленым)
            light: '#FFE0B5',
            dark: '#C47D41',
        },
        info: {
            main: '#3E9BAF',   // Бирюзово-синий (освежает)
            light: '#9FE2F2',
            dark: '#1E6F80',
        },
        success: {
            main: '#4E9F6B',   // Спокойный травяной
            light: '#95D9AE',
            dark: '#2D6E42',
        },
        background: {
            default: '#F7F9F8', // Почти белый с холодным подтоном
            paper: '#FFFFFF',   // Абсолютно белый для карточек
        },
        text: {
            primary: '#1F2A24', // Очень темный серо-зеленый (мягче черного)
            secondary: '#5F6C66',
            disabled: '#A1AEA8',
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