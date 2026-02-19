'use client';

import React, {useEffect, useState} from 'react';
import {usersApi} from '@/app/lib/apiClient';
import {
    Box,
    Chip,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {toLocaleDate} from "@/utils/dateTimeUtils";
import AvatarUpload from "@/app/(app)/profile/components/AvatarUpload";
import PageContainer from "@/components/PageContainer";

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

interface UploadResponse {
    imageUrl: string;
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
    const [uploading, setUploading] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);
            const res = await usersApi.get('/profile');
            setProfileData(res.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    const firstNameInitial = profileData.firstName ? profileData.firstName[0].toUpperCase() : profileData.email[0]?.toUpperCase() || '?';

    const uploadAvatar = async (file: File) => {
        if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
            alert('Выберите изображение до 5MB');
            return;
        }

        const formData = new FormData();
        formData.append('image', file);

        setUploading(true);

        try {
            const data: UploadResponse = await usersApi.post(`/upload-avatar`, formData);
            setPreviewImage(URL.createObjectURL(file));
            setProfileData(prev => ({...prev, avatarUrl: data.imageUrl}));
            console.log('✅ Avatar uploaded:', data.imageUrl);
        } catch (err) {
            console.error('Upload error:', err);
            alert('Ошибка загрузки: ' + err);
            setPreviewImage(null);
        } finally {
            setUploading(false);
        }
    };

    const formatBirthDate = (dateString: Date | null | undefined) => {
        if (!dateString) return 'Не указана';
        try {
            return toLocaleDate(dateString);
        } catch {
            return 'Не указана';
        }
    };

    const fullName = `${profileData.lastName} ${profileData.firstName} ${profileData.middleName || ''}`.trim();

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

    return (
        <PageContainer>
            <Box sx={{
                px: {xs: 2, md: 0}
            }}>
                <Grid container justifyContent="center">
                    <Grid size={{xs: 12, sm: 10, md: 7}}>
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
                                    <AvatarUpload
                                        avatarUrl={previewImage || profileData.avatarUrl || null}
                                        firstNameInitial={firstNameInitial}
                                        uploading={uploading}
                                        onAvatarChange={uploadAvatar}
                                        size="medium"
                                    />

                                    <Box flex={1}>
                                        <Typography variant="h4" fontWeight={700}
                                                    gutterBottom
                                                    sx={{
                                                        mb: 0.5,
                                                        maxWidth: '80%',
                                                    }}
                                        >
                                            {fullName || profileData.email}
                                        </Typography>
                                        <Typography variant="subtitle2"
                                                    color="text.secondary"
                                                    noWrap
                                                    sx={{
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        width: '80%',
                                                    }}
                                        >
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
        </PageContainer>
    );
}
