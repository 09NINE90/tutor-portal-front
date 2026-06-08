'use client';

import React, {useCallback, useEffect, useState} from 'react';
import {usersApi} from '@/app/api/apiClient';
import {
    Box, Button, Card, Fade,
    Divider,
    Stack, TextField, Tooltip,
    Typography
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {toLocaleDate} from "@/utils/dateTimeUtils";
import AvatarUpload from "@/app/(app)/profile/components/AvatarUpload";
import PageContainer from "@/components/PageContainer";
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import {normalizeApiError} from "@/utils/normalizeApiError";
import ProfileLoading from "@/app/(app)/profile/components/ProfileLoading";
import toast from "react-hot-toast";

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

interface FieldErrors {
    firstName?: string[];
    lastName?: string[];
    middleName?: string[];
}

interface UserEditProfile {
    firstName: string;
    lastName: string;
    middleName?: string;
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
    const [editProfileData, setEditProfileData] = useState<UserEditProfile>({
        firstName: '',
        lastName: '',
        middleName: '',
    });
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [editLoading, setEditLoading] = useState(false);
    const [editError, setEditError] = useState<any>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [editing, setEditing] = useState(false);
    const [showView, setShowView] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const setEditProfile = useCallback(() => {
        setEditProfileData({
            firstName: profileData.firstName,
            lastName: profileData.lastName,
            middleName: profileData.middleName,
        });
    }, [profileData]);

    const loadProfile = async () => {
        try {
            setLoading(true);
            const res = await usersApi.get('/profile');
            setProfileData(res.data);
            setEditProfileData({
                firstName: res.data.firstName,
                lastName: res.data.lastName,
                middleName: res.data.middleName,
            });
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

    const handleChange =
        (field: keyof UserEditProfile) =>
            (event: React.ChangeEvent<HTMLInputElement>) => {
                const value = event.target.value;
                setEditProfileData(prev => ({
                    ...prev,
                    [field]: value,
                }));
            };

    const handleEditing = () => {
        if (editing) {
            setEditing(false);
            setTimeout(() => {
                setEditing(false);
                setShowView(true);
            }, 300);
        } else {
            setShowView(false);
            setTimeout(() => {
                setEditing(true);
                setEditing(true);
            }, 300);
        }
    };

    const handleSave = async () => {
        try {
            setEditLoading(true);
            setFieldErrors({});
            setEditError(null);

            await usersApi.put('/profile', editProfileData);
            setProfileData(prev => ({
                ...prev,
                firstName: editProfileData.firstName,
                lastName: editProfileData.lastName,
                middleName: editProfileData.middleName,
            }))

            toast.success('Данные обновлены!')
            handleEditing();
        } catch (err) {
            const data = normalizeApiError(err);
            if (data?.error === 'VALIDATION_ERROR' && data.fieldErrors) {
                setFieldErrors(data.fieldErrors as FieldErrors);
                setEditError('Исправьте ошибки в форме.');
            } else {
                setEditError('Что-то пошло не так.');
            }
        } finally {
            setEditLoading(false);
        }
    }

    const isSameInfo = profileData.firstName.trim() === editProfileData.firstName.trim() &&
        profileData.lastName.trim() === editProfileData.lastName.trim() &&
        profileData?.middleName?.trim() === editProfileData?.middleName?.trim();

    const saveDisabled = isSameInfo || editLoading;

    const fullName = `${profileData.lastName} ${profileData.firstName} ${profileData.middleName || ''}`.trim();

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <ProfileLoading/>
        );
    }

    return (
        <PageContainer>
            <Box sx={{
                px: {xs: 2, md: 0}
            }}>
                <Grid container justifyContent="center">
                    <Grid size={{xs: 12, sm: 10, md: 7}}>
                        {editing ? (
                            <Fade key="edit" in={!showView} timeout={500}>
                                <Card
                                    elevation={0}
                                    sx={{
                                        p: {xs: 3, md: 4},
                                        position: 'relative',
                                    }}
                                >
                                    <Tooltip title="Отмена">
                                        <Box
                                            onClick={handleEditing}
                                            sx={{
                                                position: 'absolute',
                                                top: 20,
                                                right: 30,
                                                cursor: 'pointer',
                                            }}
                                        >
                                            <CloseIcon sx={{color: 'text.primary'}}/>
                                        </Box>
                                    </Tooltip>
                                    <Stack spacing={3} pt={3}>
                                        <TextField
                                            label="Фамилия"
                                            fullWidth
                                            required
                                            value={editProfileData.lastName}
                                            onChange={handleChange('lastName')}
                                            error={!!fieldErrors.lastName}
                                            helperText={fieldErrors.lastName?.[0] ?? ''}
                                        />

                                        <TextField
                                            label="Имя"
                                            fullWidth
                                            required
                                            value={editProfileData.firstName}
                                            onChange={handleChange('firstName')}
                                            error={!!fieldErrors.firstName}
                                            helperText={fieldErrors.firstName?.[0] ?? ''}
                                        />

                                        <TextField
                                            label="Отчество"
                                            fullWidth
                                            value={editProfileData.middleName}
                                            onChange={handleChange('middleName')}
                                            error={!!fieldErrors.middleName}
                                            helperText={fieldErrors.middleName?.[0] ?? ''}
                                        />
                                        <Button variant='contained'
                                                onClick={handleSave}
                                                loading={editLoading}
                                                disabled={saveDisabled}
                                        >
                                            Сохранить
                                        </Button>
                                    </Stack>
                                </Card>
                            </Fade>
                        ) : (
                            <Fade key="view" in={showView} timeout={500}>
                                <Card
                                    elevation={0}
                                    sx={{
                                        p: {xs: 3, md: 4},
                                        position: 'relative',
                                    }}
                                >
                                    <Tooltip title="Редактировать профиль">
                                        <Box
                                            onClick={handleEditing}
                                            sx={{
                                                position: 'absolute',
                                                top: 20,
                                                right: 30,
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease-in-out',
                                                '&:hover': {
                                                    scale: 1.2,
                                                }
                                            }}
                                        >
                                            <EditIcon sx={{color: 'text.primary'}}/>
                                        </Box>
                                    </Tooltip>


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
                                                    {profileData.email || 'Почта не указана'}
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
                                </Card>
                            </Fade>
                        )}
                    </Grid>
                </Grid>
            </Box>
        </PageContainer>
    );
}
