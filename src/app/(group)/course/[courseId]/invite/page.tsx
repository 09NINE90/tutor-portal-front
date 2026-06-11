'use client';
import {useEffect, useState} from 'react';
import {useParams, useSearchParams} from 'next/navigation';
import {useRouter} from 'next/navigation';
import type {ApiError} from "@/types/apiError.interface";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {coursesApi} from "@/app/api/apiClient";
import {LOGIN_REDIRECT} from "@/constants";
import {Alert, Box, Button, CircularProgress, Typography} from "@mui/material";

export default function CourseInvitePage() {
    const router = useRouter();
    const params = useParams();
    const searchParams = useSearchParams();

    const courseId = params.courseId as string;
    const token = searchParams.get('token');
    const [error, setError] = useState<ApiError | null>(null);
    const [status, setStatus] = useState<'loading' | 'joining' | 'success' | 'error' | 'unauthorized'>('loading');

    const getErrorMessage = (code: string): string => {
        const messages: Record<string, string> = {
            'COURSE_OWNER_CANT_JOIN': 'Вы владелец курса и уже имеете полный доступ!',
            'INVITE_LINK_INVALID': 'Недействительная пригласительная ссылка',
            'INVITE_LINK_EXCEEDED': 'Ссылка исчерпала лимит использований',
            'INVITE_LINK_EXPIRED': 'Срок действия ссылки истёк',
            'INVITE_LINK_INACTIVE': 'Ссылка неактивна (отключена создателем)',
            'COURSE_NOT_FOUND': 'Курс не найден'
        };
        return messages[code] || error?.message || 'Неизвестная ошибка';
    };

    useEffect(() => {
        const joinCourse = async () => {
            if (!token || !courseId) {
                setStatus('error');
                return;
            }

            try {
                setStatus('joining');
                setError(null);
                const res = await coursesApi.post(`${courseId}/invite-links/join`, {token: token})

                setStatus('success');
                router.push(`/course/${courseId}`);
            } catch (err) {
                const apiError = normalizeApiError(err);
                setError(apiError);
                if (apiError.status === 401) {
                    setStatus('unauthorized');
                } else if ([
                    'COURSE_OWNER_CANT_JOIN',
                    'INVITE_LINK_INVALID',
                    'INVITE_LINK_EXCEEDED',
                    'INVITE_LINK_EXPIRED',
                    'INVITE_LINK_INACTIVE',
                    'COURSE_NOT_FOUND'
                ].includes(apiError.error || '')) {
                    setStatus('error');
                } else {
                    throw apiError;
                }
            }
        };

        joinCourse();
    }, [courseId, token, router]);

    if (status === 'joining' || status === 'loading') {
        return (
            <Box
                sx={{
                    height: '100vh',
                    bgcolor: 'background.default',
                    display: 'flex',
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Box display="flex" flexDirection="column" alignItems="center" gap={2} p={4}>
                    <CircularProgress/>
                    <Typography color='textPrimary'>Присоединяемся к курсу...</Typography>
                </Box>
            </Box>
        );
    }

    if (status === 'unauthorized') {
        return (
            <Box
                sx={{
                    height: '100vh',
                    bgcolor: 'background.default',
                    display: 'flex',
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Box maxWidth={500} mx="auto" p={4} textAlign="center">
                    <Alert severity="info" sx={{mb: 3}}>
                        <Typography variant="h6" gutterBottom color='textPrimary'>
                            Вас пригласили в курс!
                        </Typography>
                        <Typography color='textPrimary'>
                            Для присоединения к курсу необходимо авторизоваться или зарегистрироваться.
                        </Typography>
                    </Alert>

                    <Box display="flex" flexDirection='column' gap={2} justifyContent="center">
                        <Button
                            variant="contained"
                            onClick={() => {
                                localStorage.setItem(LOGIN_REDIRECT, `/course/${courseId}/invite?token=${token}`);
                                router.push('/auth/login');
                            }}
                        >
                            Войти
                        </Button>
                        <Button
                            variant="outlined"
                            onClick={() => {
                                localStorage.setItem(LOGIN_REDIRECT, `/course/${courseId}/invite?token=${token}`);
                                router.push('/auth/register');
                            }}
                        >
                            Регистрация
                        </Button>
                    </Box>
                </Box>
            </Box>
        );
    }

    if (status === 'error' && error) {
        const message = getErrorMessage(error.error || '');

        if (error.error === 'COURSE_OWNER_CANT_JOIN') {
            return (
                <Box sx={{
                    height: '100vh',
                    bgcolor: 'background.default',
                    display: 'flex',
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <Box maxWidth={500} mx="auto" p={4} textAlign="center">
                        <Alert severity="success" sx={{mb: 3}}>
                            <Typography variant="h6" gutterBottom color='textPrimary'>
                                {message}
                            </Typography>
                        </Alert>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={() => router.push(`/course/${courseId}`)}
                        >
                            Перейти к курсу
                        </Button>
                    </Box>
                </Box>
            );
        }

        return (
            <Box sx={{
                height: '100vh',
                bgcolor: 'background.default',
                display: 'flex',
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <Box maxWidth={500} mx="auto" p={4}>
                    <Alert severity="error" sx={{py: 3}}>
                        <Typography color='textPrimary' mb={3}>{message}</Typography>
                        <Button color="inherit" onClick={() => router.push('/courses')}>
                            Перейти к курсам
                        </Button>
                    </Alert>
                </Box>
            </Box>
        );
    }

    if (status === 'success') {
        return null;
    }

    return null;

}
