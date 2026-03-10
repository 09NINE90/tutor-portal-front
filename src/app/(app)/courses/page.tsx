'use client';

import Grid from '@mui/material/Grid';
import CourseCard from "@/app/(app)/courses/components/courseCard";
import React, {useCallback, useEffect, useState} from "react";
import EmptyState from "@/app/(app)/courses/components/emptyCourses";
import type {IDashboardCoursesResponse} from "@/types/course.interface";
import CourseGridSkeleton from "@/app/(app)/courses/components/courseGridSkeleton";
import ModalCourse from "@/app/(app)/courses/components/modalCourse";
import {coursesApi} from "@/app/lib/apiClient";
import {Box, Button, Fade, Pagination, Stack, Typography, useMediaQuery} from "@mui/material";
import {theme} from "@theme/theme";

export default function Page() {
    const pageSize = 12;
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [animatedCourses, setAnimatedCourses] = useState<{ [key: string]: boolean }>({});

    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [dashboardData, setDashboardData] = useState<IDashboardCoursesResponse>({
        totalPages: 0, totalElements: 0, currentPage: 0, pageSize: 12, courses: [], permissions: []
    });
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const canCreateCourse = useCallback(() => {
        return dashboardData.permissions.includes('COURSE_CREATE');
    }, [dashboardData.permissions]);

    const fetchCourses = useCallback(async (pageNum: number = currentPage) => {
        setError(null);
        setLoading(true);
        try {
            const res = await coursesApi.get<IDashboardCoursesResponse>(
                `/dashboard?page_number=${pageNum - 1}&page_size=${pageSize}`
            );
            setDashboardData(res.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, [pageSize, currentPage]);

    const handlePageChange = useCallback((_: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
        window.scrollTo({top: 0, behavior: 'smooth'});
    }, []);

    const refreshCourses = useCallback(() => {
        fetchCourses(1);
    }, []);

    useEffect(() => {
        fetchCourses(currentPage);
    }, [currentPage]);

    useEffect(() => {
        fetchCourses(1);
    }, []);

    useEffect(() => {
        setAnimatedCourses({})
        const timeouts: NodeJS.Timeout[] = [];
        dashboardData.courses.forEach((course, index) => {
            timeouts[index] = setTimeout(() => {
                setAnimatedCourses(prev => ({...prev, [course.id]: true}));
            }, index * 100);
        });

        return () => timeouts.forEach(clearTimeout);
    }, [dashboardData.courses]);

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <CourseGridSkeleton/>
        );
    }

    if (dashboardData.courses.length === 0) {
        return (
            <EmptyState
                canCreateCourse={canCreateCourse()}
                refreshCourses={refreshCourses}
            />
        )
    }

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '90vh',
            width: '100%'
        }}>
            <Box sx={{display: 'flex', flexDirection: 'column', flex: 1, p: 2, gap: 2}}>
                <Stack direction="row" spacing={2} sx={{alignItems: 'center'}}>
                    {canCreateCourse() && (
                        <Fade in={canCreateCourse()} timeout={{enter: 600, exit: 300}}>
                            <Button variant="contained"
                                    onClick={() => setOpenCreateModal(true)}
                                    sx={{width: 'fit-content'}}
                            >
                                Создать курс
                            </Button>
                        </Fade>
                    )}
                    <Fade in={dashboardData.totalElements > 0} timeout={{enter: 600, exit: 300}}>
                        <Typography variant="body1" color='textPrimary'>
                            {canCreateCourse() ? 'Создано' : 'Доступно'} курсов {dashboardData.totalElements}
                        </Typography>
                    </Fade>

                </Stack>
                <Grid container spacing={2}>
                    {dashboardData.courses.map(course => (
                        <Grid
                            key={course.id}
                            size={{xs: 12, sm: 6, md: 3, lg: 2}}
                        >
                            <CourseCard
                                course={course}
                                animatedCourses={animatedCourses}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Box>
            {dashboardData?.totalPages && dashboardData.totalPages > 1 && (
                <Box sx={{
                    mx: 'auto',
                    pb: {xs: 2, md: 4},
                    pt: 3,
                }}>
                    <Pagination
                        count={dashboardData?.totalPages || 1}
                        page={currentPage}
                        onChange={handlePageChange}
                        shape="rounded"
                        color="primary"
                        variant="outlined"
                        size={isMobile ? 'small' : 'medium'}
                        sx={{'& .MuiPaginationItem-root': {m: 0.5}}}
                    />
                </Box>
            )}
            <ModalCourse
                open={openCreateModal}
                setOpen={setOpenCreateModal}
                refreshCourses={refreshCourses}
            />
        </Box>
    )
}