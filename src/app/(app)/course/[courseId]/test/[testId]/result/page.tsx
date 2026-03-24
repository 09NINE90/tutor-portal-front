'use client';

import {useParams, useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import {Box, Button, Card, CardContent, Stack, Typography, Alert, Chip, Divider} from "@mui/material";
import PageContainer from "@/components/PageContainer";
import TestResultSkeleton from "./skeleton/TestResultSkeleton";
import type {QuestionResultDto, TestResultRsDto} from "@/types/task.interface";
import {tasksApi} from "@/app/api/apiClient";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import toast from "react-hot-toast";
import {CheckCircle, Error} from "@mui/icons-material";
import {getTestAnswerColorByStatus} from "@/utils/colorsByVariable";

const TestResultPage = () => {
    const params = useParams();
    const courseId = params.courseId as string;
    const testId = Number(params.testId);
    const router = useRouter();

    const [result, setResult] = useState<TestResultRsDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<ApiError | null>(null);

    useEffect(() => {
        fetchTestResult();
    }, [testId]);

    const fetchTestResult = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const response = await tasksApi.get(`/tests/${testId}/result`);
            setResult(response.data);
            setIsLoading(false);
        } catch (err) {
            const apiError = normalizeApiError(err);
            if (apiError && apiError.error === "TEST_NOT_PASSED") {
                router.push(`/course/${courseId}/test/${testId}`)
            } else {
                setError(apiError);
                toast.error('Не удалось загрузить тест');
                setIsLoading(false);
            }
        }
    };

    if (isLoading) {
        return (
            <PageContainer>
                <TestResultSkeleton/>
            </PageContainer>
        );
    }

    if (error || !result) {
        return (
            <PageContainer>
                <Box sx={{maxWidth: 900, mx: 'auto'}}>
                    <Card sx={{p: 4}}>
                        <Alert
                            severity="error"
                            action={
                                <Button color="inherit" size="small" onClick={fetchTestResult}>
                                    Повторить
                                </Button>
                            }
                        >
                            {error?.message}
                        </Alert>
                    </Card>
                </Box>
            </PageContainer>
        );
    }

    const percentageColor = result.percentage >= 80 ? 'success' :
        result.percentage >= 50 ? 'warning' : 'error';

    const showCurrentAnswer = (question: QuestionResultDto): boolean => {
        return question.answerStatus === "UNKNOWN" && question.questionType === "OPEN" ||
            question.answerStatus === "INCORRECT" && question.questionType !== "OPEN";
    }

    return (
        <PageContainer backLink={`/course/${courseId}`}>
            <Box sx={{maxWidth: 900, mx: 'auto', px: {xs: 2, md: 4}}}>
                {/* Шапка с результатами */}
                <Card sx={{p: 4, mb: 4}}>
                    <Typography variant="h4" gutterBottom component="h1" sx={{flex: 1}}>
                        Результаты теста
                    </Typography>

                    <Alert severity={percentageColor as any} sx={{mb: 0}}>
                        <Typography variant="body1">
                            Вы набрали {result.totalScore} из {result.maxScore} баллов
                            ({Math.round(result.percentage)}%)
                        </Typography>
                    </Alert>
                </Card>

                {/* Детализация по вопросам */}
                <Stack spacing={3}>
                    {result.questionResults.map((question, index) => (
                        <Card key={question.questionTitle} sx={{p: {xs: 1, md: 3}}}>
                            <CardContent>
                                <Stack spacing={2}>
                                    {/* Заголовок вопроса */}
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Typography variant="h6" sx={{fontWeight: 600}}>
                                            Вопрос {index + 1}
                                        </Typography>
                                        <Chip
                                            label={`${question.earnedPoints}/${question.maxPoints}`}
                                            color={getTestAnswerColorByStatus(question.answerStatus)}
                                            size="small"
                                            icon={question.answerStatus === "CURRENT" ? <CheckCircle/> : <Error/>}
                                        />
                                    </Stack>

                                    <Divider sx={{my: 1}}/>

                                    <Typography variant="body1" sx={{mb: 2, lineHeight: 1.6}}>
                                        {question.questionTitle}
                                    </Typography>

                                    {/* Ответы */}
                                    <Stack spacing={2}>
                                        {showCurrentAnswer(question) && (
                                            <Stack direction="column" spacing={1}>
                                                <Typography variant="body2">
                                                    Правильный ответ:
                                                </Typography>
                                                <Card
                                                    variant="outlined"
                                                    sx={{p: 2, bgcolor: 'success.50'}}
                                                >
                                                    <Typography
                                                        variant="body2"
                                                        color="success.main"
                                                        sx={{fontWeight: 700}}
                                                    >
                                                        {question.currentAnswer}
                                                    </Typography>
                                                </Card>
                                            </Stack>
                                        )}
                                        <Stack direction="column" spacing={1}>
                                            <Typography variant="body2">
                                                Ваш ответ:
                                            </Typography>
                                            <Card
                                                variant="outlined"
                                                sx={{p: 2}}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    color={getTestAnswerColorByStatus(question.answerStatus)}
                                                    sx={{fontWeight: 700}}
                                                >
                                                    {question.selectedAnswer || 'Не отвечено'}
                                                </Typography>
                                            </Card>
                                        </Stack>
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    ))}
                </Stack>
            </Box>
        </PageContainer>
    );
};

export default TestResultPage;
