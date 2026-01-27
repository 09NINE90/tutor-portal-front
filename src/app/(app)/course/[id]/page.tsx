'use client';

import {useParams, useRouter} from "next/navigation";
import {
    Box,
    Button,
    useMediaQuery
} from "@mui/material";
import React, {useEffect, useState} from "react";
import {coursesApi, tasksApi} from "@/app/lib/apiClient";
import type {ICourse} from "@/types/course.interface";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {theme} from "@theme/theme";
import CoursePageSkeleton from "@/app/(app)/course/[id]/components/coursePageSkeleton";
import type {TaskDto} from "@/types/task.interface";
import CourseTasksList from "@/app/(app)/course/[id]/components/courseTasksList";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import CreateTaskModal from "@/app/(app)/course/[id]/components/CreateTaskModal";
import CourseMembersList from "@/app/(app)/course/[id]/components/CourseMembersList";
import CourseTitleBlock from "@/app/(app)/course/[id]/components/CourseTitleBlock";

const CoursePage = () => {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [course, setCourse] = useState<ICourse>({
        id: '',
        title: '',
        description: '',
        imageUrl: ''
    });
    const [tasks, setTasks] = useState<TaskDto[]>([]);
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tasksError, setTasksError] = useState<ApiError | null>(null);
    const [tasksLoading, setTasksLoading] = useState(true);
    const [createTaskOpen, setCreateTaskOpen] = useState(false);

    const refreshCourse = async () => {
        if (!id) return;
        setError(null);
        setLoading(true);
        try {
            const res = await coursesApi.get<ICourse>(`/${id}`);
            setCourse(res.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    const refreshTasks = async () => {
        if (!id) return;
        try {
            setTasksLoading(true);
            setTasksError(null);
            const res = await tasksApi.get<TaskDto[]>(`/${id}`);
            setTasks(res.data);
        } catch (err) {
            setTasksError(normalizeApiError(err));
        } finally {
            setTasksLoading(false);
        }
    };

    useEffect(() => {
        refreshCourse();
    }, []);

    useEffect(() => {
        if (course.id) {
            refreshTasks();
        }
    }, [course.id]);

    const handleBack = () => {
        router.back();
    };

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <CoursePageSkeleton/>
        );
    }


    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                pt: {xs: 2, md: 4}
            }}
        >
            <Button
                onClick={handleBack}
                startIcon={<ArrowBackIcon/>}
                sx={{
                    ml: 3,
                    display: isMobile ? 'none' : null,
                    position: 'absolute',
                    color: 'text.secondary',
                    borderColor: 'divider',
                    '&:hover': {
                        borderColor: 'primary.main',
                        bgcolor: 'primary.50',
                        color: 'primary.main'
                    }
                }}
                variant="text"
                size='large'
            >
                Назад
            </Button>
            <Box sx={{maxWidth: {xs: '100%', sm: '80%'}, mx: 'auto', px: {xs: 2, md: 4}}}>
                <CourseTitleBlock
                    isMobile={isMobile}
                    course={course}
                />
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', lg: 'row' },
                    gap: 4,
                    mt: 4,
                }}>
                    <Box sx={{
                        width: { xs: '100%', lg: '25%' },
                        flexShrink: 0,
                        height: { xs: 'auto', lg: '100%' }
                    }}>
                        <CourseMembersList courseId={id} />
                    </Box>
                    <Box sx={{
                        flex: 1,
                        width: { xs: '100%', lg: '70%' },
                        height: { xs: 'auto', lg: '100%' }
                    }}>
                        <CourseTasksList
                            tasks={tasks}
                            tasksError={tasksError}
                            tasksLoading={tasksLoading}
                            setCreateTaskOpen={setCreateTaskOpen}
                        />
                    </Box>
                </Box>
                <CreateTaskModal
                    open={createTaskOpen}
                    setOpen={setCreateTaskOpen}
                    courseId={id}
                    refreshTasks={refreshTasks}
                />
            </Box>
        </Box>
    );
};

export default CoursePage;