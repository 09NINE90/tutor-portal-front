import {useCallback, useEffect, useState} from "react";
import {useDebouncedCallback} from 'use-debounce';
import {courseApi, coursesApi, usersApi} from "@/app/api/apiClient";
import {
    Alert,
    Autocomplete,
    Avatar,
    Box,
    Button,
    CircularProgress,
    DialogActions,
    Divider,
    TextField,
    Typography
} from "@mui/material";
import type {ApiError} from "@/types/apiError.interface";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {type CreateInviteLinkRqDto, emptyCreateInviteLink, type InviteLinkRsDto} from "@/types/course.interface";
import InviteLinkSection from "@/app/(app)/course/[courseId]/components/InviteLinkSection";
import toast from "react-hot-toast";

interface Props {
    onClose: () => void;
    onSuccess: () => void;
    courseId: string;
}

interface UserOption {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatarS3Key?: string;
}

const AddUserModalContent = ({onClose, onSuccess, courseId}: Props) => {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState<UserOption[]>([]);
    const [error, setError] = useState<ApiError | null>(null);
    const [loading, setLoading] = useState(false);
    const [inviteLoading, setInviteLoading] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [selectedUser, setSelectedUser] = useState<UserOption | null>(null);

    const [inviteLink, setInviteLink] = useState<InviteLinkRsDto | null>(null);
    const [createInvite, setCreateInvite] = useState<CreateInviteLinkRqDto>(emptyCreateInviteLink);
    const [creatingLink, setCreatingLink] = useState(false);
    const [loadingLink, setLoadingLink] = useState(false);
    const [copied, setCopied] = useState(false);

    const fetchInviteLink = useCallback(async () => {
        try {
            setLoadingLink(true);
            const res = await coursesApi
                .get<InviteLinkRsDto>(`/${courseId}/invite-links`);
            setInviteLink(res.data ?? null);
        } catch (err) {
            setError(normalizeApiError(err))
        } finally {
            setLoadingLink(false);
        }
    }, [courseId]);

    const createInviteLink = useCallback(async () => {
        if (inviteLink || creatingLink || loadingLink) return;

        try {
            setCreatingLink(true);
            setError(null);

            await coursesApi.post(`/${courseId}/invite-links`, createInvite);

            await fetchInviteLink();
        } catch (err) {
            setError(normalizeApiError(err));
        } finally {
            setCreatingLink(false);
        }
    }, [courseId, inviteLink, creatingLink, fetchInviteLink]);

    const handleCopy = useCallback(() => {
        if (!inviteLink?.inviteLink) return;

        navigator.clipboard.writeText(inviteLink.inviteLink);
        setCopied(true);
        toast.success("Ссылка скопирована!")

        setTimeout(() => setCopied(false), 3000);
    }, [inviteLink?.inviteLink]);

    const fetchUsers = useCallback(async (query: string) => {
        if (query.length < 3) {
            setOptions([]);
            return;
        }
        try {
            setLoading(true);
            const {data} = await usersApi.get<UserOption[]>(`/${courseId}/search`, {
                params: {query: query}
            });
            setOptions(data);
        } catch (err) {
            setError(normalizeApiError(err))
            setOptions([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const handleInvite = async () => {
        if (!selectedUser) return;

        try {
            setInviteLoading(true);
            const formData = new FormData();
            formData.append('id', selectedUser.id);
            await courseApi.post(`/${courseId}/invite`, formData, {
                headers: {'Content-Type': 'multipart/form-data'}
            });

            toast.success(`Пользователь ${selectedUser.lastName} ${selectedUser.firstName} приглашен!`)
            onSuccess()
            onClose()
        } catch (err) {
            setError(normalizeApiError(err))
        } finally {
            setInviteLoading(false);
        }
    }

    const debouncedFetch = useDebouncedCallback(fetchUsers, 400);

    const handleUserSelect = useCallback((event: any, value: UserOption | null) => {
        setSelectedUser(value);
    }, []);

    useEffect(() => {
        fetchInviteLink();
    }, [fetchInviteLink]);

    return (
        <Box
            sx={{
                py: 1,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
                justifyContent: 'space-between'
            }}
        >
            <Box sx={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                {error && (
                    <Alert severity="error">
                        {error.message}
                    </Alert>
                )}
                <Autocomplete
                    open={open && inputValue.length >= 3}
                    onOpen={() => setOpen(true)}
                    onClose={() => setOpen(false)}
                    inputValue={inputValue}
                    onInputChange={(_, newInput) => {
                        setInputValue(newInput);
                        setOpen(newInput.length >= 3);
                        if (newInput.length >= 3) debouncedFetch(newInput);
                        else setOptions([]);
                    }}
                    options={options}
                    loading={loading}
                    value={selectedUser}
                    onChange={handleUserSelect}
                    filterOptions={x => x}
                    getOptionLabel={(option) => `${option.firstName} ${option.lastName}`}
                    isOptionEqualToValue={(option, value) => option.id === value?.id}
                    renderOption={(props, option) => {
                        const {key, ...optionProps} = props;

                        return (
                            <li key={option.email} {...optionProps}>
                                <Avatar src={option.avatarS3Key} sx={{mr: 2, width: 32, height: 32}}/>
                                <Box>
                                    <Typography variant="body1">
                                        {`${option.firstName} ${option.lastName}`}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {option.email}
                                    </Typography>
                                </Box>
                            </li>
                        );
                    }}

                    renderInput={(params) => (
                        <TextField
                            {...params}
                            fullWidth
                            label="Поиск по ФИО"
                            placeholder="Введите имя или фамилию"
                            slotProps={{
                                input:
                                    {
                                        ...params.InputProps,
                                        endAdornment:
                                            <>
                                                {loading ? <CircularProgress color="inherit" size={20}/> : null}
                                                {params.InputProps.endAdornment}
                                            </>
                                    }
                            }}
                        />
                    )}
                    noOptionsText={
                        loading ? "Ищем..." :
                            inputValue.length < 3 ? "≥3 символа" : "Не найдено"
                    }
                />
                <DialogActions sx={{py: 2, px: 0}}>
                    <Button
                        fullWidth
                        onClick={handleInvite}
                        loading={inviteLoading}
                        disabled={!selectedUser}
                        variant="contained"
                        startIcon={
                            selectedUser ? (
                                <Avatar sx={{width: 24, height: 24}} src={selectedUser.avatarS3Key}/>
                            ) : undefined
                        }
                    >
                        {!inviteLoading
                            ? selectedUser
                                ? `Пригласить ${selectedUser.firstName}`
                                : 'Выберите пользователя'
                            : 'Направляем...'
                        }
                    </Button>
                </DialogActions>
            </Box>

            <Divider sx={{my: 3, color: 'text.secondary'}}>
                ИЛИ
            </Divider>

            <InviteLinkSection
                loadingLink={loadingLink}
                inviteLink={inviteLink}
                creatingLink={creatingLink}
                createInviteLink={createInviteLink}
                handleCopy={handleCopy}
                copied={copied}
            />
        </Box>
    );
}

export default AddUserModalContent;