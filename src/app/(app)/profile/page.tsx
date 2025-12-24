'use client';

import React, {useEffect, useState} from 'react';
import {usersApi} from '@/app/lib/apiClient';
import {Avatar, Box, Chip, Divider, Paper, Stack, Typography} from "@mui/material";
import Grid from "@mui/material/Grid";
import {theme} from "@theme/theme";
import {toLocaleDate} from "@/utils/dateTimeUtils";

interface UserProfileResponse {
    id: string;
    email: string;
    roles: string[];
    firstName: string;
    lastName: string;
    middleName?: string;
    birthDate?: Date | null;
    gender?: string;
    avatarUrl?: string;
}

export default function ProfilePage() {
    const [profileData, setProfileData] = useState<UserProfileResponse>({
        id: '',
        email: '',
        roles: [],
        firstName: '',
        lastName: '',
        middleName: '',
        birthDate: null,
        gender: '',
        avatarUrl: ''
    });
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const res = await usersApi.get('/profile');
                setProfileData(res.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
                <Typography variant="h6">Загрузка профиля...</Typography>
            </Box>
        );
    }

    const fullName = `${profileData.lastName} ${profileData.firstName} ${profileData.middleName || ''}`.trim();
    const firstNameInitial = profileData.firstName ? profileData.firstName[0].toUpperCase() : profileData.email[0]?.toUpperCase() || '?';
    const avatarSrc = profileData.avatarUrl || '/profile.jpg';

    const formatBirthDate = (dateString: Date | null | undefined) => {
        if (!dateString) return 'Не указана';
        try {
            return toLocaleDate(dateString);
        } catch {
            return 'Не указана';
        }
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            bgcolor: 'background.default',
            py: {xs: 1, sm: 2, md: 4}
        }}>
            <Grid container justifyContent="center">
                <Grid size={{xs: 12, sm: 10, md: 7}}>
                    {/* Главная карточка профиля */}
                    <Paper
                        elevation={4}
                        sx={{
                            p: {xs: 3, md: 4},
                            borderRadius: 3,
                            bgcolor: 'background.paper',
                        }}
                    >
                        <Stack spacing={3}>
                            {/* Аватар и базовая информация */}
                            <Stack direction="row" spacing={3} alignItems="center">
                                <Avatar
                                    src={avatarSrc}
                                    sx={{
                                        width: {xs: 64, md: 80},
                                        height: {xs: 64, md: 80},
                                        bgcolor: 'primary.main',
                                        fontSize: {xs: '1.5rem', md: '2rem'},
                                        fontWeight: 700
                                    }}
                                >
                                    {firstNameInitial}
                                </Avatar>

                                <Box flex={1}>
                                    <Typography variant="h4" fontWeight={700} gutterBottom sx={{mb: 0.5}}>
                                        {fullName || profileData.email}
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        {profileData.email}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Divider/>

                            {/* Личные данные */}
                            <Box>
                                <Typography variant="h6" gutterBottom fontWeight={600}>
                                    Личные данные
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid size={6}>
                                        <Typography variant="body2" color="text.secondary">
                                            Дата рождения
                                        </Typography>
                                        <Typography variant="body1">
                                            {formatBirthDate(profileData.birthDate)}
                                        </Typography>
                                    </Grid>
                                    <Grid size={6}>
                                        <Typography variant="body2" color="text.secondary">
                                            Пол
                                        </Typography>
                                        <Typography variant="body1">
                                            {profileData.gender}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Stack>
                    </Paper>

                    {/* Быстрые действия */}
                    <Paper
                        elevation={4}
                        sx={{mt: 3, p: 3, borderRadius: 3,}}>
                        <Typography variant="h6" gutterBottom fontWeight={600}>
                            Быстрые действия
                        </Typography>
                        <Stack direction={{xs: 'column', sm: 'row'}} spacing={2}>
                            <Chip
                                label="Редактировать профиль"
                                variant="outlined"
                                clickable
                                sx={{flex: 1, justifyContent: 'center'}}
                            />
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}
