'use client';

import {
    Box,
    Typography,
    TextField,
    Button,
    Stack,
    Alert, Divider
} from '@mui/material';
import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import axios from 'axios';
import {AUTH_API_BASE, AUTH_API_HOST} from '@/app/config';
import {getAccessToken, setAuthData} from "@/app/api/apiFactory";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {LOGIN_REDIRECT} from "@/constants";
import PasswordField from "@/components/utils/PasswordField";
import OauthButton from "@/app/(auth)/auth/components/OauthButton";
import AuthContainer from "@/app/(auth)/auth/components/AuthContainer";

type FieldErrors = {
    login?: string[];
    password?: string[];
};

export default function LoginPage() {
    const router = useRouter();

    const [login, setLogin] = useState('');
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
                {login: login.trim(), password: password},
                {withCredentials: true}
            );
            setAuthData(res.data.accessToken ?? null, res.data.permissions || null);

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

    const loginForm = () => {
        return (
            <>
                <Typography variant="h4" color="textPrimary" gutterBottom>
                    Вход
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate width={"100%"}>
                    <Stack spacing={2.5}>

                        {error && (
                            <Alert severity="error" variant="outlined">
                                {error}
                            </Alert>
                        )}

                        <TextField
                            label="Логин"
                            type="text"
                            fullWidth
                            required
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            autoComplete="email"
                            error={!!fieldErrors.login}
                            helperText={fieldErrors.login?.[0] ?? ''}
                        />

                        <PasswordField
                            password={password}
                            setPassword={setPassword}
                            fieldErrors={fieldErrors}
                        />

                        <Button
                            type="submit"
                            variant="contained"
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

                        <Divider sx={{my: 3, color: 'text.secondary'}}>
                            или войти через
                        </Divider>
                        <Stack direction="row" spacing={2} justifyContent={'center'}>
                            <OauthButton
                                link={`${AUTH_API_HOST}/oauth2/authorization/yandex`}
                                icon_src={"/ya.svg"}
                                icon_alt={"Yandex"}
                            />
                            <OauthButton
                                link={`${AUTH_API_HOST}/oauth2/authorization/google`}
                                icon_src={"/Google_logo.png"}
                                icon_alt={"Google"}
                            />
                        </Stack>
                    </Stack>
                </Box>
            </>
        );
    }

    return (
        <AuthContainer>
            {loginForm()}
        </AuthContainer>
    );
}
