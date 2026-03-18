'use client';

import PageContainer from "@/components/PageContainer";
import {useParams, useRouter} from "next/navigation";
import {Box, Button, Card, CardContent, Divider, Stack, Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import {taskApi} from "@/app/api/apiClient";
import {
    emptyTaskPageData,
    type TaskPageData
} from "@/types/task.interface";
import FileButton from "@/components/utils/FileButton";
import DueAtText from "@/app/(app)/course/[courseId]/task/[taskId]/components/DueAtText";
import MaxScoreText from "@/app/(app)/course/[courseId]/task/[taskId]/components/MaxScoreText";
import TaskPageSkeleton from "@/app/(app)/course/[courseId]/task/[taskId]/components/skeletons/TaskPageSkeleton";
import SubmitTask from "@/app/(app)/course/[courseId]/task/[taskId]/components/SubmitTask";
import {isTask, isTest} from "@/utils/taskUtils";
import Submissions from "@/app/(app)/course/[courseId]/task/[taskId]/components/submissions/Submissions";
import {getPermissions} from "@/app/api/apiFactory";
import TestAnswers from "@/app/(app)/course/[courseId]/task/[taskId]/components/TestAnswers";

const TaskPage = () => {
    const params = useParams();
    const courseId = params.courseId as string;
    const taskId = params.taskId as string;
    const router = useRouter();

    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [pageData, setPageData] = useState<TaskPageData>(emptyTaskPageData);

    const canSubmitTask = () => {
        return getPermissions().includes('TASK_SUBMIT');
    };

    const refreshTask = async () => {
        if (!taskId || !courseId) return;

        try {
            setError(null);
            setLoading(true);
            const res = await taskApi.get<TaskPageData>(
                `/course/${courseId}/tasks/${taskId}`
            );
            setPageData(res.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmissionSuccess = () => {
        refreshTask();
    };

    useEffect(() => {
        refreshTask();
    }, [courseId, taskId]);

    if (error) throw error;
    if (loading) return <TaskPageSkeleton/>;

    const hasSubmission: boolean = pageData.submissions.length > 0 && isTask(pageData.task);
    const hasTestAnswer: boolean = pageData.usersTestResults.length > 0 && isTest(pageData.task);

    return (
        <PageContainer>
            <Box sx={{
                display: "flex",
                flexDirection: "column",
                maxWidth: {xs: '100%', sm: '80%'},
                mx: 'auto',
                px: {xs: 2, md: 4},
                gap: {xs: 1, md: 3}
            }}>
                <Card
                    elevation={0}
                    sx={{
                        overflow: 'hidden',
                    }}
                >
                    <CardContent sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        p: {xs: 3, md: 4},
                        gap: 3
                    }}>
                        <Typography variant="h3" color="textPrimary">
                            {pageData.task.title}
                        </Typography>
                        <Typography variant="body1" color="textPrimary"
                                    sx={{whiteSpace: 'pre-line',}}
                        >
                            {pageData.task.body}
                        </Typography>

                        {pageData?.task?.type !== 'ANNOUNCEMENT' && (
                            <Divider sx={{my: 1}}/>
                        )}

                        <DueAtText task={pageData.task}/>

                        <MaxScoreText task={pageData.task}/>

                        {pageData.task.files && (
                            <Stack direction="column" spacing={2}>
                                <Typography variant="body2" color="textSecondary">
                                    Приложенные файлы:
                                </Typography>
                                <Stack direction={{xs: 'column', md: 'row'}} flexWrap="wrap" spacing={1} sx={{mb: 2}}>
                                    {pageData.task.files.map((file) => (
                                        <FileButton key={file.id} file={file}/>
                                    ))}
                                </Stack>
                            </Stack>
                        )}
                        {canSubmitTask() && pageData.task.testId && (
                            <Button
                                variant='contained'
                                onClick={() => router.push(`/course/${courseId}/test/${pageData.task.testId}`)}
                            >
                                Перейти в тест
                            </Button>
                        )}
                    </CardContent>
                </Card>
                {canSubmitTask() && isTask(pageData.task) && !hasSubmission && (
                    <SubmitTask
                        taskId={taskId}
                        courseId={courseId}
                        onSuccess={handleSubmissionSuccess}
                    />
                )}
                {hasSubmission && (
                    <Submissions taskData={pageData}/>
                )}
                {hasTestAnswer && (
                    <TestAnswers taskData={pageData}/>
                )}
            </Box>
        </PageContainer>
    )
};

export default TaskPage;