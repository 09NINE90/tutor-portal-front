'use client';

import React, {type ChangeEvent, useEffect, useRef, useState} from 'react';
import {usersApi} from '@/app/lib/apiClient';
import {Avatar, Box, Chip, Divider, Paper, Skeleton, Stack, Typography} from "@mui/material";
import Grid from "@mui/material/Grid";
import {toLocaleDate} from "@/utils/dateTimeUtils";
import {CloudUpload} from "@mui/icons-material";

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
    const [dragOver, setDragOver] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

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
    const avatarSrc = previewImage || profileData.avatarUrl || '/profile.jpg';

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        await uploadAvatar(file);
    };

    const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            await uploadAvatar(file);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragOver(false);
    };

    const uploadAvatar = async (file: File) => {
        if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
            alert('Выберите изображение до 5MB');
            return;
        }

        const formData = new FormData();
        formData.append('image', file);

        setUploading(true);
        setPreviewImage(URL.createObjectURL(file));

        try {
            const data: UploadResponse = await usersApi.post(`/upload-avatar`, formData);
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
                                <Box
                                    sx={{
                                        position: 'relative',
                                        cursor: 'pointer',
                                        '&.drag-over': {
                                            transform: 'scale(1.05)',
                                            '& .upload-overlay': { opacity: 1 },
                                        },
                                        '&:hover:not(.drag-over)': {
                                            transform: 'scale(1.05)',
                                            '& .upload-overlay': { opacity: 0.8 }
                                        }
                                    }}
                                    className={dragOver ? 'drag-over' : ''}
                                    onClick={handleAvatarClick}
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                >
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

                                    {/* Overlay для загрузки */}
                                    <Paper
                                        className="upload-overlay"
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            bgcolor: 'rgba(0,0,0,0.6)',
                                            color: 'white',
                                            opacity: 0,
                                            transition: 'opacity 0.2s',
                                            gap: 1,
                                            pointerEvents: 'none'
                                        }}
                                    >
                                        <CloudUpload fontSize="small"/>
                                        <Typography variant="caption">Изменить фото</Typography>
                                    </Paper>

                                    {/* Progress */}
                                    {uploading && (
                                        <Skeleton
                                            variant="circular"
                                            sx={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: {xs: 64, md: 80},
                                                height: {xs: 64, md: 80},
                                                zIndex: 2
                                            }}
                                        />
                                    )}
                                </Box>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    style={{display: 'none'}}
                                />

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
