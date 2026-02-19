'use client';

import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    Alert, FormHelperText, InputLabel, Select, FormControl, MenuItem, type SelectChangeEvent, FormControlLabel,
    Checkbox,
} from '@mui/material';
import React, {useState} from 'react';
import {useRouter} from 'next/navigation';
import axios from 'axios';
import {AUTH_API_BASE} from '@/app/config';
import {setAccessToken} from "@/app/lib/apiFactory";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {AdapterDateFns} from "@mui/x-date-pickers/AdapterDateFns";
import {ru} from "date-fns/locale";
import {format, parseISO} from "date-fns";
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider";
import {DatePicker} from "@mui/x-date-pickers";
import {LOGIN_REDIRECT} from "@/constants";

type FieldErrors = {
    email?: string[];
    password?: string[];
    firstName?: string[];
    lastName?: string[];
    middleName?: string[];
    birthDate?: string[];
    gender?: string[];
    tutor?: string[];
};

export default function RegisterPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [middleName, setMiddleName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [gender, setGender] = useState('');
    const [tutor, setTutor] = useState<boolean>(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const res = await axios.post(
                `${AUTH_API_BASE}/register`,
                {
                    email,
                    password,
                    firstName,
                    lastName,
                    middleName: middleName || null,
                    birthDate: birthDate || null,
                    gender: gender || 'UNKNOWN',
                    tutor: tutor
                },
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
            } else {
                setError('Не удалось зарегистрироваться. Возможно, email уже используется.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGenderChange = (event: SelectChangeEvent) => {
        setGender(event.target.value);
    };

    const handleTutorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTutor(event.target.checked);
    };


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
                    maxWidth: 480,
                    p: 4,
                    borderRadius: 3,
                }}
            >
                <Typography variant="h4" component="h1" gutterBottom>
                    Регистрация
                </Typography>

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
                        <TextField
                            label="Фамилия"
                            fullWidth
                            required
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            error={!!fieldErrors.lastName}
                            helperText={fieldErrors.lastName?.[0] ?? ''}
                        />

                        <TextField
                            label="Имя"
                            fullWidth
                            required
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            error={!!fieldErrors.firstName}
                            helperText={fieldErrors.firstName?.[0] ?? ''}
                        />

                        <TextField
                            label="Отчество"
                            fullWidth
                            value={middleName}
                            onChange={(e) => setMiddleName(e.target.value)}
                            error={!!fieldErrors.middleName}
                            helperText={fieldErrors.middleName?.[0] ?? ''}
                        />

                        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
                            <DatePicker
                                label="Дата рождения"
                                value={birthDate ? parseISO(birthDate) : null}
                                onChange={(date) => setBirthDate(date ? format(date, "yyyy-MM-dd") : '')}
                                maxDate={new Date()}
                                slotProps={{
                                    textField: {
                                        fullWidth: true,
                                        required: true,
                                        error: !!fieldErrors?.birthDate,
                                        helperText: fieldErrors?.birthDate?.[0] ?? ''
                                    }
                                }}
                            />
                        </LocalizationProvider>
                        <FormControl fullWidth error={!!fieldErrors.gender}>
                            <InputLabel shrink>Пол</InputLabel>
                            <Select
                                value={gender}
                                label="Пол"
                                onChange={handleGenderChange}
                                displayEmpty
                            >
                                <MenuItem value="">
                                    <em>Не выбран</em>
                                </MenuItem>
                                <MenuItem value="MALE">Мужской</MenuItem>
                                <MenuItem value="FEMALE">Женский</MenuItem>
                            </Select>
                            {fieldErrors.gender && (
                                <FormHelperText>{fieldErrors.gender[0]}</FormHelperText>
                            )}
                        </FormControl>

                        {/* Новый чекбокс для роли учителя */}
                        <FormControl
                            error={!!fieldErrors.tutor}
                            component="fieldset"
                            variant="standard"
                        >
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={tutor}
                                        onChange={handleTutorChange}
                                        color="primary"
                                    />
                                }
                                label={
                                    <Typography variant="body1">
                                        Зарегистрироваться как преподаватель
                                    </Typography>
                                }
                            />
                            {fieldErrors.tutor && (
                                <FormHelperText error>
                                    {fieldErrors.tutor[0]}
                                </FormHelperText>
                            )}
                        </FormControl>

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            disabled={loading}
                        >
                            {loading ? 'Регистрируем...' : 'Зарегистрироваться'}
                        </Button>

                        <Button
                            variant="text"
                            fullWidth
                            onClick={() => router.push('/auth/login')}
                            sx={{
                                color: 'primary.light',
                                '&:hover': {
                                    color: 'primary.dark',
                                    backgroundColor: 'transparent',
                                },
                            }}
                        >
                            Уже есть аккаунт? Войти
                        </Button>
                    </Stack>
                </Box>
            </Paper>
        </Box>
    );
}
