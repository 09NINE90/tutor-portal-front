'use client'

import {useParams} from "next/navigation";
import PageContainer from "@/components/PageContainer";
import {Alert, Box, Button, Card, LinearProgress, Stack, Typography} from "@mui/material";
import useCreateTask from "@/app/(app)/course/[courseId]/create-task/hooks/useCreateTask";
import React from "react";
import TaskTypeSelector from "@/app/(app)/course/[courseId]/create-task/components/TaskTypeSelector";
import BasicTaskForm from "@/app/(app)/course/[courseId]/create-task/components/BasicTaskForm";
import TestTaskForm from "@/app/(app)/course/[courseId]/create-task/components/TestTaskForm";
import FileUploadSection from "@/app/(app)/course/[courseId]/create-task/components/FileUploadSection";

const CreateTaskPage = () => {
    const params = useParams();
    const courseId = params.courseId as string;

    const {
        form,
        taskType,
        testQuestions,
        files,
        isLoading,
        error,
        uploadProgress,
        handleTaskTypeChange,
        handleFormChange,
        handleTestQuestionsChange,
        handleFilesChange,
        handleSubmit,
        handleCancel
    } = useCreateTask(courseId);


    return (
        <PageContainer>
            <Box sx={{maxWidth: {xs: '100%', sm: '80%'}, mx: 'auto', px: {xs: 2, md: 4}}}>
                <Card sx={{p: 4}}>
                    <Stack direction="column" spacing={2}>
                        <Typography variant="h4" gutterBottom>
                            Создание задания
                        </Typography>

                        {error && (
                            <Box sx={{mb: 3}}>
                                <Alert severity="error" variant="outlined">
                                    {error.message}
                                </Alert>
                            </Box>
                        )}

                        {isLoading && (
                            <Box sx={{mb: 3, width: '100%'}}>
                                <Typography variant="body2" sx={{mb: 1}}>
                                    Создаём задание... {Math.round(uploadProgress)}%
                                </Typography>
                                <LinearProgress variant="determinate" value={uploadProgress}/>
                            </Box>
                        )}

                        <TaskTypeSelector
                            taskType={taskType}
                            onChange={handleTaskTypeChange}
                        />

                        <FileUploadSection
                            files={files}
                            onChange={handleFilesChange}
                            maxFiles={5}
                            disabled={isLoading}
                        />

                        <BasicTaskForm
                            form={form}
                            taskType={taskType}
                            onChange={handleFormChange}
                            disabled={isLoading}
                        />

                        {taskType === 'ASSIGNMENT_TEST' && (
                            <TestTaskForm
                                questions={testQuestions}
                                onUpdate={handleTestQuestionsChange}
                            />
                        )}
                    </Stack>
                    <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{mt: 4}}>
                        <Button
                            variant="outlined"
                            onClick={handleCancel}
                            disabled={isLoading}
                        >
                            Отмена
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Создаём...' : 'Создать задание'}
                        </Button>
                    </Stack>
                </Card>

            </Box>
        </PageContainer>
    );
}

export default CreateTaskPage;