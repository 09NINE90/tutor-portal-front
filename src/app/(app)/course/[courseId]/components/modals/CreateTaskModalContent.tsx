'use client';

import {
    Box,
    Button,
    TextField,
    Stack,
    FormControlLabel,
    Switch,
    Alert,
    Typography,
    LinearProgress, Slider
} from '@mui/material';
import {DateTimePicker} from '@mui/x-date-pickers/DateTimePicker';
import {AdapterDateFns} from '@mui/x-date-pickers/AdapterDateFns';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {ru} from 'date-fns/locale';
import React, {useEffect, useState,} from 'react';
import {taskApi} from '@/app/lib/apiClient';
import {type CreateTaskRqDto, emptyCreateTaskRqDto, type TaskDto, type TaskType} from '@/types/task.interface';
import {FileUploadArea} from "@/app/(app)/course/[courseId]/components/FileUploadArea";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import {format, parseISO} from "date-fns";
import {formatDueAtUTC} from "@/utils/dateTimeUtils";
import {getPointByValue} from "@/utils/textUtils";
import CustomSlider from "@/components/utils/CustomSlider";
import {TASK_DESC_LIMIT, TASK_TITLE_LIMIT} from "@/constants";
import toast from "react-hot-toast";

interface Props {
    courseId: string;
    onClose: () => void;
    onSuccess: () => void;
}

type Step = 'IDLE' | 'CREATING_TASK' | 'CREATING_TASK_ERROR' | 'UPLOADING_FILES' | 'UPLOADING_FILES_ERROR' | 'DONE';

export default function CreateTaskModalContent({courseId, onClose, onSuccess}: Props) {
    const [step, setStep] = useState<Step>('IDLE');
    const [taskId, setTaskId] = useState<string | null>(null);
    const [form, setForm] = useState<CreateTaskRqDto>(emptyCreateTaskRqDto);
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [buttonText, setButtonText] = useState('Создать задание');

    const handleFileRemove = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const uploadFiles = async () => {
        if (!taskId || files.length === 0) return;

        setStep('UPLOADING_FILES');
        setLoading(true);
        setError(null);

        const formData = new FormData();
        files.forEach(file => formData.append('files', file));
        setUploadProgress(50);

        try {
            await taskApi.post(`/${taskId}/files`, formData, {
                headers: {'Content-Type': 'multipart/form-data'}
            });
            setUploadProgress(100);
            setStep('DONE');
            onSuccess?.();
            onClose();
        } catch (err) {
            setError(normalizeApiError(err));
            setStep('UPLOADING_FILES_ERROR');
        } finally {
            setLoading(false);
        }
    };


    const handleSubmit = async () => {
        if (!form.content.trim() || !form.title.trim()) return;

        if (taskId && step === 'UPLOADING_FILES_ERROR') {
            await uploadFiles();
            return;
        }

        if (step !== 'IDLE') return;

        setError(null);
        setUploadProgress(0);
        setStep('CREATING_TASK');
        setLoading(true);

        try {
            const payload: CreateTaskRqDto = {
                title: form.title.trim(),
                content: form.content.trim(),
                type: form.type,
                ...(form.dueAt && {dueAt: formatDueAtUTC(form.dueAt)}),
                maxScore: form.requiresGrading ? Number(form.maxScore) : null,
                requiresGrading: form.requiresGrading
            };

            setUploadProgress(20);

            const taskResponse = await taskApi.post<TaskDto>(`/${courseId}`, payload);
            setTaskId(taskResponse.data.id);
            setUploadProgress(40);

            toast.success(`Задание создано!`)
        } catch (err) {
            setError(normalizeApiError(err));
            setStep('CREATING_TASK_ERROR');
        } finally {
            setLoading(false);
        }
    };

    const saveWithoutFiles = async () => {
        onSuccess?.()
        onClose()
    }

    useEffect(() => {
        if (taskId && step === 'CREATING_TASK') {
            if (files.length === 0) {
                saveWithoutFiles();
            } else {
                uploadFiles();
            }
        }
    }, [taskId, step, files.length]);

    useEffect(() => {
        if (loading) {
            setButtonText(step === 'CREATING_TASK' ? 'Создаём задание...' : 'Загружаем файлы...');
        } else if (step === 'UPLOADING_FILES_ERROR') {
            setButtonText('Повторить загрузку файлов');
        } else if (step === 'CREATING_TASK_ERROR') {
            setButtonText('Повторить создание');
        } else if (step === 'IDLE') {
            setButtonText('Создать задание');
        } else if (taskId && !loading) {
            setButtonText('Готово!');
        }
    }, [step, taskId, loading]);


    const isAssignment = form.type !== 'ANNOUNCEMENT';
    const isStartForm = step === 'IDLE';

    return (
        <Box display="flex" flexDirection="column" gap={2} height="100%">
            {error && (
                <Alert severity="error" variant="outlined">
                    {error.message}
                </Alert>
            )}


            {loading && (
                <Box sx={{width: '100%'}}>
                    <Typography variant="body2" sx={{mb: 1}}>
                        Создаём задание... {Math.round(uploadProgress)}%
                    </Typography>
                    <LinearProgress variant="determinate" value={uploadProgress}/>
                </Box>
            )}

            <FileUploadArea
                files={files}
                onFilesChange={(newFiles) => setFiles(prev => [...prev, ...newFiles])}
                onRemoveFile={handleFileRemove}
                maxFiles={5}
                disabled={loading}
            />

            {taskId && (
                <Alert severity="success" variant="outlined">
                    Задание создано! {files.length > 0 ? 'Загружаем файлы...' : 'Готово!'}
                </Alert>
            )}
            <TextField
                label={
                    form.title.length > 0 ?
                        `Заголовок (${form.title.length}/${TASK_TITLE_LIMIT})` :
                        `Заголовок (${TASK_TITLE_LIMIT} символов)`
                }
                type="text"
                fullWidth
                required
                value={form.title}
                disabled={loading || !isStartForm}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= TASK_TITLE_LIMIT) {
                        setForm({...form, title: value})
                    }
                }}
            />

            <TextField
                label={
                    form.content.length > 0 ?
                        `Текст задания (${form.content.length}/${TASK_DESC_LIMIT})` :
                        `Текст задания (${TASK_DESC_LIMIT} символов)`
                }
                multiline
                rows={4}
                fullWidth
                required
                value={form.content}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= TASK_DESC_LIMIT) {
                        setForm({...form, content: value})
                    }
                }}
                disabled={loading || !isStartForm}
                placeholder="Напишите задание или объявление..."
            />

            {/* Тип задания */}
            <FormControlLabel
                control={
                    <Switch
                        checked={isAssignment}
                        onChange={(e) => {
                            if (!e.target.checked) {
                                setForm({
                                    ...form,
                                    type: 'ANNOUNCEMENT',
                                    dueAt: undefined,
                                    maxScore: 0
                                });
                            } else {
                                setForm({
                                    ...form,
                                    type: 'ASSIGNMENT_TEXT',
                                    dueAt: form.dueAt,
                                    maxScore: form.maxScore
                                });
                            }
                        }}
                        disabled={loading || !isStartForm}
                    />
                }
                label="Это задание (не объявление)"
                sx={{
                    color: (theme) => theme.palette.text.primary
                }}
            />

            {isAssignment && (
                <Stack direction='column' spacing={2}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
                        <DateTimePicker
                            label="Дедлайн"
                            value={form.dueAt ? parseISO(form.dueAt) : null}
                            onChange={(date) => setForm({
                                ...form,
                                dueAt: date ? format(date, "yyyy-MM-dd'T'HH:mm") : ''
                            })}
                            disabled={loading || !isStartForm}
                            minDateTime={new Date()}
                            slotProps={{
                                textField: {fullWidth: true}
                            }}
                        />
                    </LocalizationProvider>
                    <Stack>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={form.requiresGrading}
                                    onChange={(e) => {
                                        setForm({
                                            ...form,
                                            requiresGrading: e.target.checked,
                                            maxScore: e.target.checked ? 50 : 0
                                        });
                                    }}
                                    disabled={loading || !isStartForm}
                                />
                            }
                            label="Задание с оценкой"
                            sx={{
                                color: (theme) => theme.palette.text.primary
                            }}
                        />
                        {isAssignment && form.requiresGrading && (
                        <Stack direction="column" spacing={2} alignItems="start">
                            <Typography color="text.primary">Максимум: {getPointByValue(form.maxScore ?? 1)}</Typography>
                            <CustomSlider
                                value={form.maxScore}
                                setValue={(newValue) => setForm({...form, maxScore: newValue as number})}
                                label={getPointByValue(form.maxScore ?? 1)}
                            />
                        </Stack>
                        )}
                    </Stack>
                </Stack>
            )}

            <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                disabled={
                    loading ||
                    !form.content.trim() ||
                    !form.title.trim() ||
                    step === 'DONE'
                }
                sx={{mt: 'auto'}}
            >
                {buttonText}
            </Button>
            {step === 'UPLOADING_FILES_ERROR' && (
                <Button
                    variant="outlined"
                    size="large"
                    onClick={saveWithoutFiles}
                    disabled={loading}
                    sx={{mt: 'auto'}}
                >
                    Сохранить без файлов
                </Button>
            )}
        </Box>
    );
}
