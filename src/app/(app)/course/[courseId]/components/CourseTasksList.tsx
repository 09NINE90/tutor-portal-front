import {
    Box,
    Button,
    Card,
    CardContent,
    Pagination,
    Skeleton,
    Stack,
    Typography,
    useMediaQuery
} from "@mui/material";
import type {TaskByPageDto} from "@/types/task.interface";
import type {ApiError} from "@/types/apiError.interface";
import React, {useCallback, useEffect, useState} from "react";
import CreateTaskModal from "@/app/(app)/course/[courseId]/components/modals/CreateTaskModal";
import {tasksApi} from "@/app/lib/apiClient";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {theme} from "@theme/theme";
import PostCard from "@/app/(app)/course/[courseId]/components/PostCard";
import {isLongText} from "@/utils/textUtils";

interface Props {
    courseId: string;
    canCreateTask: boolean;
}

export default function CourseTasksList({courseId, canCreateTask}: Props) {
    const pageSize = 10;
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [createTaskOpen, setCreateTaskOpen] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [pageData, setPageData] = useState<TaskByPageDto | null>(null);
    const [expandedTasks, setExpandedTasks] = useState<{ [key: string]: boolean }>({});

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const getCurrentPage = useCallback(() => {
        const pageParam = searchParams.get('page');
        return pageParam ? Math.max(1, parseInt(pageParam, 10)) : 1;
    }, [searchParams]);

    const fetchTasks = useCallback(async (pageNum: number = 1) => {
        if (!courseId) return;
        try {
            setLoading(true);
            setError(null);
            const res = await tasksApi.get<TaskByPageDto>(
                `/${courseId}?page_number=${pageNum - 1}&page_size=${pageSize}`
            );
            setPageData(res.data);
        } catch (err) {
            setError(normalizeApiError(err));
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    const handlePageChange = useCallback((_: React.ChangeEvent<unknown>, page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString());
        router.push(`${pathname}?${params.toString()}`, {scroll: false});
        fetchTasks(page);
        window.scrollTo({top: 0, behavior: 'smooth'});
    }, [fetchTasks, pathname, searchParams, router]);

    const refreshTasks = useCallback(() => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('page');
        router.replace(`${pathname}?${params.toString()}`, {scroll: false});
        fetchTasks(1);
    }, [fetchTasks, pathname, searchParams, router]);

    const toggleTaskExpand = useCallback((taskId: string) => {
        setExpandedTasks(prev => ({
            ...prev,
            [taskId]: !prev[taskId]
        }));
    }, []);

    useEffect(() => {
        if (courseId) {
            fetchTasks(getCurrentPage());
        }
    }, [courseId, fetchTasks, getCurrentPage]);

    useEffect(() => {
        if (courseId && !loading) {
            fetchTasks(getCurrentPage());
        }
    }, [searchParams]);

    if (error) {
        return (
            <Box>
                <Card
                    elevation={0}
                    sx={{textAlign: 'center', py: 6}}
                >
                    <Typography color="text.secondary" variant="h6">
                        Произошла ошибка получения заданий
                    </Typography>
                    <Typography color="text.secondary" sx={{mt: 1}}>
                        {error.message}
                    </Typography>
                </Card>
            </Box>
        )
    }

    if (loading) {
        return (
            <Box>
                <Skeleton variant="text" sx={{height: 60, width: '30%', mb: 2}}/>
                {
                    Array(3).fill(0).map((_, i) => (
                        <Card key={i}
                              elevation={0}
                              sx={{mb: 2}}
                        >
                            <CardContent sx={{py: 3}}>
                                <Skeleton variant="rectangular" height={70} sx={{mb: 2}}/>
                                <Stack direction="row" spacing={2}>
                                    <Skeleton variant='rounded' width="20%" height={30}/>
                                    <Skeleton variant='rounded' width="20%" height={30}/>
                                </Stack>
                            </CardContent>
                        </Card>
                    ))
                }
            </Box>
        )
    }

    if (pageData?.totalElements === 0) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', width: '100%', minHeight: {xs: 200, lg: 400}}}>
                <Card
                    elevation={0}
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        py: 6,
                        px: 4,
                        gap: 3,
                        width: '100%',
                        overflow: 'hidden'
                    }}>
                    <Typography color="text.secondary" variant="h6">
                        Заданий пока нет
                    </Typography>

                    {canCreateTask && (
                        <>
                            <Typography color="text.secondary" variant="body1">
                                Будьте первым, кто создаст задание!
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={() => setCreateTaskOpen(true)}
                                sx={{
                                    px: 2,
                                    width: {xs: "100%", sm: "auto"},
                                    fontSize: '1.1rem'
                                }}
                            >
                                Новое задание
                            </Button>
                        </>
                    )}
                </Card>
                <CreateTaskModal
                    open={createTaskOpen}
                    setOpen={setCreateTaskOpen}
                    courseId={courseId}
                    refreshTasks={refreshTasks}
                />
            </Box>

        )
    }

    const currentPageNum = getCurrentPage();

    return (
        <Box sx={{width: '100%'}}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{mb: 3}}>
                <Typography variant="h5" color="text.primary">
                    Задания ({pageData?.totalElements})
                </Typography>
                {canCreateTask && (
                    <Button
                        variant="contained"
                        onClick={() => setCreateTaskOpen(true)}
                        sx={{
                            px: 2,
                            fontSize: '1.1rem'
                        }}
                    >
                        Новое задание
                    </Button>
                )}
            </Stack>
            {pageData?.tasks.map((task) => {

                    const isExpanded = expandedTasks[task.id];
                    const longText = isLongText(task.body);

                    return (
                        <PostCard
                            key={task.id}
                            isExpanded={isExpanded}
                            longText={longText}
                            toggleTaskExpand={toggleTaskExpand}
                            task={task}
                            courseId={courseId}
                        />
                    )
                }
            )}
            {pageData?.totalPages && pageData.totalPages > 1 && (
                <Box sx={{display: 'flex', justifyContent: 'center', mt: 4, pb: {xs: 2, md: 0}}}>
                    <Pagination
                        count={pageData?.totalPages || 1}
                        page={currentPageNum}
                        onChange={handlePageChange}
                        shape="rounded"
                        color="primary"
                        variant="outlined"
                        size={isMobile ? 'small' : 'medium'}
                        sx={{'& .MuiPaginationItem-root': {m: 0.5}}}
                    />
                </Box>
            )}
            <CreateTaskModal
                open={createTaskOpen}
                setOpen={setCreateTaskOpen}
                courseId={courseId}
                refreshTasks={refreshTasks}
            />
        </Box>
    )
}