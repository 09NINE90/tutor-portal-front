'use client';

import {useParams, useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import {Alert, Box, Button, Card, Stack} from "@mui/material";
import PageContainer from "@/components/PageContainer";
import TestResultSkeleton from "./skeleton/TestResultSkeleton";
import type {TestResultRsDto} from "@/types/task.interface";
import {tasksApi} from "@/app/api/apiClient";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import toast from "react-hot-toast";
import ResultHeader from "./components/ResultHeader";
import ResultQuestionCard from "./components/ResultQuestionCard";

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
    }, [courseId, testId]);

    const fetchTestResult = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const response = await tasksApi.get(`/tests/${testId}/result`);
            setResult(response.data);
        } catch (err) {
            const apiError = normalizeApiError(err);
            if (apiError && apiError.error === "TEST_NOT_PASSED") {
                router.push(`/course/${courseId}/test/${testId}`);
                return;
            } else {
                setError(apiError);
                toast.error('Не удалось загрузить тест');
            }
        } finally {
            setIsLoading(false);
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
                            {error?.message || 'Не удалось загрузить результаты теста'}
                        </Alert>
                    </Card>
                </Box>
            </PageContainer>
        );
    }

    return (
        <PageContainer backLink={`/course/${courseId}`}>
            <Box sx={{maxWidth: 900, mx: 'auto', px: {xs: 2, md: 4}}}>
                <ResultHeader result={result}/>

                <Stack spacing={3}>
                    {result.questionResults.map((question, index) => (
                        <ResultQuestionCard
                            key={question.id}
                            question={question}
                            index={index}
                        />
                    ))}
                </Stack>
            </Box>
        </PageContainer>
    );
};

export default TestResultPage;
