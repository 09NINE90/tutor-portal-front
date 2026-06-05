'use client';

import {useState, useCallback} from 'react';
import {useRouter} from 'next/navigation';
import toast from 'react-hot-toast';
import {taskApi} from '@/app/api/apiClient';
import type {CreateTaskRqDto, TaskType, TestQuestion} from '@/types/task.interface';
import {emptyCreateTaskRqDto} from '@/types/task.interface';
import {normalizeApiError} from '@/utils/normalizeApiError';
import type {ApiError} from '@/types/apiError.interface';
import {formatDueAtUTC} from '@/utils/dateTimeUtils';
import type {TaskDto} from '@/types/task.interface';

const useCreateTask = (courseId: string) => {
    const router = useRouter();

    const [form, setForm] = useState<CreateTaskRqDto>(emptyCreateTaskRqDto);
    const [taskType, setTaskType] = useState<TaskType>('ASSIGNMENT_TEXT');
    const [testQuestions, setTestQuestions] = useState<TestQuestion[]>([]);
    const [files, setFiles] = useState<File[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [taskId, setTaskId] = useState<string | null>(null);

    const handleTaskTypeChange = useCallback((newType: TaskType) => {
        setTaskType(newType);
        if (newType !== 'ASSIGNMENT_TEST') {
            setTestQuestions([]);
        }
        setForm(prev => ({
            ...prev,
            type: newType,
            maxScore: newType === 'ASSIGNMENT_TEXT' ? prev.maxScore : 0
        }));
    }, []);

    const handleFormChange = useCallback((updates: Partial<CreateTaskRqDto>) => {
        setForm(prev => ({...prev, ...updates}));
        setError(null);
    }, []);

    const handleTestQuestionsChange = useCallback((questions: TestQuestion[]) => {
        setTestQuestions(questions);
    }, []);

    const handleFilesChange = useCallback((newFiles: File[]) => {
        setFiles(newFiles);
    }, []);

    const uploadFiles = useCallback(async (taskId: string) => {
        if (files.length === 0) return;

        setIsLoading(true);
        setError(null);
        setUploadProgress(50);

        const formData = new FormData();
        files.forEach(file => formData.append('files', file));

        try {
            const toastId = toast.loading('Загружаем файлы!');
            await taskApi.post(`/${taskId}/files`, formData, {
                headers: {'Content-Type': 'multipart/form-data'}
            });
            setUploadProgress(100);
            toast.success('Файлы загружены!', {id: toastId});
        } catch (err) {
            setError(normalizeApiError(err));
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, [files]);

    const handleSubmit = useCallback(async () => {
        if (!form.title.trim() || !form.content.trim()) {
            toast.error('Заполните заголовок и текст');
            return;
        }

        if (taskType === 'ASSIGNMENT_TEST' && testQuestions.filter(q => q.text.trim()).length === 0) {
            toast.error('Добавьте хотя бы один вопрос');
            return;
        }

        setIsLoading(true);
        setError(null);
        setUploadProgress(20);

        try {
            const payload: CreateTaskRqDto = {
                title: form.title.trim(),
                content: form.content.trim(),
                type: taskType,
                ...(form.dueAt && {dueAt: formatDueAtUTC(form.dueAt)}),
                maxScore: form.requiresGrading ? Number(form.maxScore) : null,
                requiresGrading: form.requiresGrading,
                ...(taskType === 'ASSIGNMENT_TEST' && {
                    testQuestions: testQuestions
                        .filter(q => q.text.trim())
                        .map(q => ({
                            text: q.text.trim(),
                            type: q.type,
                            points: q.points,
                            exampleAnswerStructure: q.type === 'OPEN' && q.exampleAnswerStructure !== null
                                ? q.exampleAnswerStructure.trim()
                                : null,
                            answers: q.type === 'OPEN'
                                ? []
                                : q.answers.map(a => ({
                                    text: a.text.trim(),
                                    isCorrect: a.isCorrect
                                }))
                        } as TestQuestion))
                })
            };

            setUploadProgress(40);
            const response = await taskApi.post<TaskDto>(`/${courseId}`, payload);
            setTaskId(response.data.id);
            setUploadProgress(60);

            toast.success('Задание создано!');

            if (files.length > 0) {
                await uploadFiles(response.data.id);
            }

            router.push(`/course/${courseId}`);
        } catch (err) {
            setError(normalizeApiError(err));
            toast.error('Ошибка создания задания');
        } finally {
            setIsLoading(false);
            setUploadProgress(0);
        }
    }, [form, taskType, testQuestions, files, courseId, uploadFiles, router]);

    const handleCancel = useCallback(() => {
        router.back();
    }, [router]);

    return {
        form,
        taskType,
        testQuestions,
        files,
        isLoading,
        error,
        uploadProgress,
        taskId,
        handleTaskTypeChange,
        handleFormChange,
        handleTestQuestionsChange,
        handleFilesChange,
        handleSubmit,
        handleCancel
    };
}

export default useCreateTask;
