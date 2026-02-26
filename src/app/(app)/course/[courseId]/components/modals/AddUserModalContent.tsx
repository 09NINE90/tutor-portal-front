import {useCallback, useState} from "react";
import {useDebouncedCallback} from 'use-debounce';
import {courseApi, usersApi} from "@/app/lib/apiClient";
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

    return (
        <Box sx={{p: {xs: 1, md: 3}}}>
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

            <Divider sx={{my: 3}}/>

            <DialogActions sx={{p: 0, justifyContent: 'space-between'}}>
                <Button onClick={onClose} variant="outlined">
                    Отмена
                </Button>
                <Button
                    onClick={handleInvite}
                    loading={inviteLoading}
                    disabled={!selectedUser}
                    variant="contained"
                    startIcon={<Avatar sx={{width: 20, height: 20}} src={selectedUser?.avatarS3Key}/>}
                >
                    {!inviteLoading ? 'Пригласить' : 'Направляем приглашение...'}
                </Button>
            </DialogActions>

            {selectedUser && (
                <Box sx={{mt: 2, p: 2, bgcolor: 'action.hover', borderRadius: 1}}>
                    <Typography variant="body2" color="text.secondary">
                        Выбран: {selectedUser.firstName} {selectedUser.lastName}
                    </Typography>
                </Box>
            )}
        </Box>
    );
}

export default AddUserModalContent;