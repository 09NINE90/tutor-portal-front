'use client';
import {useEffect, useState} from 'react';
import {useParams, useSearchParams} from 'next/navigation';
import {useRouter} from 'next/navigation';
import type {ApiError} from "@/types/apiError.interface";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {coursesApi} from "@/app/lib/apiClient";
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

    useEffect(() => {
        const joinCourse = async () => {
            if (!token || !courseId) {
                setStatus('error');
                return;
            }

            try {
                setStatus('joining');
                setError(null);
                const res = await coursesApi.post(`${courseId}/join`, {token: token})

                setStatus('success');
                router.push(`/course/${courseId}`);
            } catch (err) {
                const error = normalizeApiError(err);
                setError(error);
                if (error.status === 401) {
                    setStatus('unauthorized');
                } else {
                    setStatus('error');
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
        throw error;
    }

    if (status === 'success') {
        return null;
    }

    return null;

}
