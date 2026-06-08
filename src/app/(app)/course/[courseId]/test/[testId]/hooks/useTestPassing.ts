'use client';

import {useState, useCallback, useEffect} from 'react';
import {useRouter} from 'next/navigation';
import toast from 'react-hot-toast';
import type {QuestionForPassingDto, TestForPassingDto, UserAnswer} from '@/types/task.interface';
import type {ApiError} from '@/types/apiError.interface';
import {normalizeApiError} from '@/utils/normalizeApiError';
import {tasksApi} from "@/app/api/apiClient";

export const useTestPassing = (courseId: string, testId: number) => {
    const router = useRouter();

    const [test, setTest] = useState<TestForPassingDto | null>(null);
    const [answers, setAnswers] = useState<Record<number, UserAnswer>>({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const loadTest = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const statusResponse = await tasksApi.get(`/tests/${testId}/status?courseId=${courseId}`);
            if (statusResponse.data.alreadyPassed) {
                router.push(`/course/${courseId}/test/${testId}/result`);
                return;
            }

            const response = await tasksApi.get(`/tests/${testId}?courseId=${courseId}`);
            setTest(response.data);
            const initialAnswers: Record<number, UserAnswer> = {};
            response.data.questions.forEach((q: QuestionForPassingDto) => {
                initialAnswers[q.id] = {
                    questionId: q.id,
                    type: q.type,
                    answerIds: [],
                    answerText: ''
                };
            });
            setAnswers(initialAnswers);
            setIsLoading(false);
        } catch (err) {
            const apiError = normalizeApiError(err);
            setError(apiError);
            toast.error('Не удалось загрузить тест');
            setIsLoading(false);
        }
    }, [testId]);

    useEffect(() => {
        loadTest();
    }, [loadTest]);

    const handleSingleAnswer = useCallback((questionId: number, answerId: number) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                answerIds: [answerId]
            }
        }));
    }, []);

    const handleMultipleAnswer = useCallback((questionId: number, answerId: number, checked: boolean) => {
        setAnswers(prev => {
            const currentAnswers = prev[questionId]?.answerIds || [];
            const newAnswers = checked
                ? [...currentAnswers, answerId]
                : currentAnswers.filter(id => id !== answerId);

            return {
                ...prev,
                [questionId]: {
                    ...prev[questionId],
                    answerIds: newAnswers
                }
            };
        });
    }, []);

    const handleOpenAnswer = useCallback((questionId: number, text: string) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                answerText: text
            }
        }));
    }, []);

    const resetAnswers = useCallback(() => {
        if (!test) return;

        const initialAnswers: Record<number, UserAnswer> = {};
        test.questions.forEach(q => {
            initialAnswers[q.id] = {
                questionId: q.id,
                type: q.type,
                answerIds: [],
                answerText: ''
            };
        });
        setAnswers(initialAnswers);
        toast.success('Ответы сброшены');
    }, [test]);

    const isQuestionAnswered = useCallback((questionId: number) => {
        const answer = answers[questionId];
        if (!answer) return false;

        const question = test?.questions.find(q => q.id === questionId);
        if (!question) return false;

        if (question.type === 'OPEN' && answer.answerText) {
            return answer.answerText.trim().length > 0;
        } else {
            return (answer.answerIds?.length || 0) > 0;
        }
    }, [answers, test]);

    const getUnansweredCount = useCallback(() => {
        if (!test) return 0;

        return test.questions.filter(q => !isQuestionAnswered(q.id)).length;
    }, [test, isQuestionAnswered]);

    const handleSubmit = useCallback(async () => {
        if (!test) return;

        const unansweredCount = getUnansweredCount();
        if (unansweredCount > 0) {
            toast.error(`Ответьте на все вопросы (${unansweredCount} ${unansweredCount === 1 ? 'не отвечен' : 'не отвечено'})`);
            return;
        }

        setIsSubmitting(true);
        const toastId = toast.loading('Отправка ответов...');

        try {
            const answersToSubmit = Object.values(answers).map(answer => ({
                questionId: answer.questionId,
                type: answer.type,
                ...(answer.type === 'OPEN'
                    ? {answerText: answer.answerText}
                    : {answerIds: answer.answerIds})
            }));

            const response = await tasksApi.post(`/tests/${testId}/submit?courseId=${courseId}`, answersToSubmit);

            console.log(response.data);

            toast.success('Тест успешно завершен!', {id: toastId});

            router.push(`/course/${courseId}/test/${testId}/result`);
        } catch (err) {
            setError(normalizeApiError(err));
            toast.error('Ошибка при отправке ответов', {id: toastId});
        } finally {
            setIsSubmitting(false);
        }
    }, [test, answers, getUnansweredCount, courseId, testId, router]);

    // Возврат на предыдущую страницу
    const handleBack = useCallback(() => {
        router.back();
    }, [router]);

    // Выход из теста с подтверждением
    const handleExit = useCallback(() => {
        if (Object.values(answers).some(a =>
            (a.answerIds?.length || 0) > 0 || a.answerText?.trim()
        )) {
            if (confirm('У вас есть несохраненные ответы. Вы уверены, что хотите выйти?')) {
                router.back();
            }
        } else {
            router.back();
        }
    }, [answers, router]);

    return {
        // Данные
        test,
        answers,
        isLoading,
        isSubmitting,
        error,

        // Метрики
        unansweredCount: getUnansweredCount(),
        totalQuestions: test?.questions.length || 0,
        maxScore: test?.questions.reduce((sum, q) => sum + q.points, 0) || 0,

        // Методы для ответов
        handleSingleAnswer,
        handleMultipleAnswer,
        handleOpenAnswer,
        isQuestionAnswered,
        resetAnswers,

        // Навигация
        handleSubmit,
        handleBack,
        handleExit,

        // Перезагрузка
        reloadTest: loadTest
    };
};

export default useTestPassing;