'use client';

import {
    Box,
    Typography,
    Button,
    Stack,
    Chip,
} from '@mui/material';
import {
    Login,
    Refresh,
    ErrorOutline,
} from '@mui/icons-material';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {LOGIN_REDIRECT, PORTAL_TITLE} from "@/constants";
import {useEffect} from "react";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import {deleteAccessToken} from "@/app/lib/apiFactory";

export default function Error({
                                  error,
                                  reset,
                              }: {
    error: Error & { digest?: string; response?: { data?: any } };
    reset: () => void;
}) {
    const router = useRouter();
    const pathname = usePathname()

    const apiError = normalizeApiError(error);
    const status: number = apiError.status;
    const code: string = apiError.error;
    const message: string = apiError.message;

    const isAuthError = status === 401 || status === 403;

    const handleBack = () => {
        router.back();
    };

    const reLogin = () => {
        deleteAccessToken()
        localStorage.setItem(LOGIN_REDIRECT, pathname || '/courses');
        router.push('/auth/login');
    }

    useEffect(() => {
        if (status === 401) {
            localStorage.setItem(LOGIN_REDIRECT, pathname || '/courses');
            router.push('/auth/login');
        }
    }, [status]);

    return (
        <Box
            sx={{
                height: '100vh',
                width: '100vw',
                overflow: 'hidden',
                m: 0,
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'background.default',
            }}
        >
            {/* Верхняя панель-лента */}
            <Box
                sx={{
                    height: 56,
                    px: {xs: 2, sm: 4},
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    bgcolor: 'primary.main',
                    color: 'background.paper',
                    boxShadow: 3,
                }}
            >
                <Typography
                    variant="h6"
                    sx={{fontWeight: 700, letterSpacing: 0.5}}
                >
                    {PORTAL_TITLE}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                    <ErrorOutline fontSize="small"/>
                    <Typography variant="body2">
                        Ошибка {status}
                    </Typography>
                </Stack>
            </Box>

            {/* Основная зона */}
            <Box
                sx={{
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: {xs: '1fr', md: '1.1fr 0.9fr'},
                    alignItems: 'center',
                    justifyItems: 'center',
                    px: {xs: 2, sm: 4, md: 6},
                    py: {xs: 3, sm: 4},
                    gap: {xs: 4, md: 6},
                }}
            >
                {/* Левая часть: текст и действия */}
                <Box
                    sx={{
                        width: '100%',
                        maxWidth: 480,
                    }}
                >
                    <Stack spacing={2.5}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Chip
                                label={code}
                                color="error"
                                variant="outlined"
                                sx={{
                                    fontFamily: 'monospace',
                                    fontSize: '0.9rem',
                                }}
                            />
                        </Stack>

                        <Typography
                            variant="h3"
                            fontWeight={800}
                            color="text.primary"
                            sx={{lineHeight: 1.1}}
                        >
                            Связь с классом потеряна
                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{lineHeight: 1.6}}
                        >
                            {message}
                        </Typography>

                        {/*{apiError?.path && (*/}
                        {/*    <Typography variant="body2" color="text.secondary">*/}
                        {/*        Путь запроса: <b>{apiError.path}</b>*/}
                        {/*    </Typography>*/}
                        {/*)}*/}

                        {apiError?.timestamp && (
                            <Typography variant="caption" color="text.secondary">
                                Время: {toLocaleDateTime(apiError.timestamp)}
                            </Typography>
                        )}

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{mt: 1}}
                        >
                            Попробуйте восстановить соединение. Если ошибка доступа,
                            войдите в аккаунт заново.
                        </Typography>

                        <Stack
                            direction={{xs: 'column', sm: 'row'}}
                            spacing={2}
                            sx={{mt: 2}}
                        >
                            <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                size="large"
                                startIcon={<Refresh/>}
                                onClick={reset}
                                sx={{py: 1.3, fontWeight: 600}}
                            >
                                Попробовать снова
                            </Button>

                            <Button
                                onClick={handleBack}
                                color="secondary"
                                fullWidth
                                variant="outlined"
                            >
                                Назад
                            </Button>

                            {isAuthError && (
                                <Button
                                    variant="outlined"
                                    color="secondary"
                                    fullWidth
                                    size="large"
                                    startIcon={<Login/>}
                                    onClick={reLogin}
                                    sx={{py: 1.3, fontWeight: 600}}
                                >
                                    Войти заново
                                </Button>
                            )}
                        </Stack>
                    </Stack>
                </Box>


            </Box>
        </Box>
    );
}
