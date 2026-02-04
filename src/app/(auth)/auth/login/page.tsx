'use client';

import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    Alert,
} from '@mui/material';
import React, {useEffect, useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import axios from 'axios';
import {AUTH_API_BASE} from '@/app/config';
import {getAccessToken, setAccessToken} from "@/app/lib/apiFactory";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {LOGIN_REDIRECT} from "@/constants";

type FieldErrors = {
    email?: string[];
    password?: string[];
};

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const res = await axios.post(
                `${AUTH_API_BASE}/login`,
                {email, password},
                {withCredentials: true}
            );
            setAccessToken(res.data.accessToken ?? null);

            const redirectPath = localStorage.getItem(LOGIN_REDIRECT) || '/courses';
            localStorage.removeItem(LOGIN_REDIRECT);

            router.push(redirectPath);
        } catch (err) {
            const data = normalizeApiError(err);
            if (data?.error === 'VALIDATION_ERROR' && data.fieldErrors) {
                setFieldErrors(data.fieldErrors as FieldErrors);
                setError('Исправьте ошибки в форме.');
            } else if (data?.error === 'AUTH_INVALID_CREDENTIALS') {
                setFieldErrors({})
                setError('Неверные данные для входа.');
            } else {
                setFieldErrors({})
                setError('Не удалось войти.');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const token = getAccessToken();
        if (token) {
            router.push('/courses')
        } else {
            return;
        }
    }, []);

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2,
            }}
        >
            <Paper
                elevation={6}
                sx={{
                    width: '100%',
                    maxWidth: 420,
                    p: 4,
                    borderRadius: 3,
                }}
            >
                <Typography variant="h4" component="h1" gutterBottom>
                    Вход
                </Typography>
                {/*<Typography variant="body2" color="text.secondary" mb={3}>*/}
                {/*    Введите свои данные, чтобы войти в Teacher Portal.*/}
                {/*</Typography>*/}

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2.5}>

                        {error && (
                            <Alert severity="error" variant="outlined">
                                {error}
                            </Alert>
                        )}

                        <TextField
                            label="Email"
                            type="email"
                            fullWidth
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            error={!!fieldErrors.email}
                            helperText={fieldErrors.email?.[0] ?? ''}
                        />

                        <TextField
                            label="Пароль"
                            type="password"
                            fullWidth
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                            error={!!fieldErrors.password}
                            helperText={fieldErrors.password?.[0] ?? ''}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            disabled={loading}
                        >
                            {loading ? 'Входим...' : 'Войти'}
                        </Button>

                        <Button
                            variant="text"
                            fullWidth
                            onClick={() => router.push('/auth/register')}
                            sx={{
                                color: 'primary.light',
                                '&:hover': {
                                    color: 'primary.dark',
                                    backgroundColor: 'transparent',
                                },
                            }}
                        >
                            Нет аккаунта? Зарегистрироваться
                        </Button>
                    </Stack>
                </Box>
            </Paper>
        </Box>
    );
}
