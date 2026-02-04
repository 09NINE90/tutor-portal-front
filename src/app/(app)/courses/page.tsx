'use client';

import Grid from '@mui/material/Grid';
import CourseCard from "@/app/(app)/courses/components/courseCard";
import React, {useCallback, useEffect, useState} from "react";
import EmptyState from "@/app/(app)/courses/components/emptyCourses";
import type {IDashboardCoursesResponse} from "@/types/course.interface";
import CourseGridSkeleton from "@/app/(app)/courses/components/courseGridSkeleton";
import ModalCourse from "@/app/(app)/courses/components/modalCourse";
import {coursesApi} from "@/app/lib/apiClient";
import {Box, Button, Pagination, Stack, Typography, useMediaQuery} from "@mui/material";
import {theme} from "@theme/theme";
import {usePathname, useRouter, useSearchParams} from "next/navigation";

export default function Page() {
    const pageSize = 12;
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [dashboardData, setDashboardData] = useState<IDashboardCoursesResponse>({
        totalPages: 0, totalElements: 0, isTutor: false, currentPage: 0, pageSize: 12, courses: []
    });
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const getCurrentPage = useCallback(() => {
        const pageParam = searchParams.get('page');
        return pageParam ? Math.max(1, parseInt(pageParam, 10)) : 1;
    }, [searchParams]);

    const fetchCourses = useCallback(async (pageNum: number = getCurrentPage()) => {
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
    }, [pageSize]);

    const handlePageChange = useCallback((_: React.ChangeEvent<unknown>, page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString());
        router.push(`${pathname}?${params.toString()}`, {scroll: false});
        fetchCourses(page);
        window.scrollTo({top: 0, behavior: 'smooth'});
    }, [fetchCourses, pathname, searchParams, router]);

    const refreshCourses = useCallback(() => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('page');
        router.replace(`${pathname}?${params.toString()}`, {scroll: false});
        fetchCourses(1);
    }, [fetchCourses, pathname, searchParams, router]);

    useEffect(() => {
        fetchCourses(getCurrentPage());
    }, [fetchCourses, getCurrentPage]);

    useEffect(() => {
        if (!loading) {
            fetchCourses(getCurrentPage());
        }
    }, [searchParams]);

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
            <EmptyState isTutor={dashboardData.isTutor} refreshCourses={refreshCourses}/>
        )
    }

    const currentPageNum = getCurrentPage();

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '90vh',
            width: '100%'
        }}>
            <Box sx={{display: 'flex', flexDirection: 'column', flex: 1, p: 2, gap: 2}}>
                <Stack direction="row" spacing={2} sx={{alignItems: 'center'}}>
                    {dashboardData.isTutor && (
                        <Button variant="contained"
                                onClick={() => setOpenCreateModal(true)}
                                sx={{width: 'fit-content'}}
                        >
                            Создать курс
                        </Button>
                    )}
                    <Typography variant="body1" color='textPrimary'>
                        {dashboardData.isTutor ? 'Создано' : 'Доступно'} курсов {dashboardData.totalElements}
                    </Typography>
                </Stack>
                <Grid container spacing={3}>
                    {dashboardData.courses.map(course => (
                        <Grid
                            key={course.id}
                            size={{xs: 12, sm: 6, md: 3, lg: 2}}
                        >
                            <CourseCard course={course}/>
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
            <ModalCourse
                open={openCreateModal}
                setOpen={setOpenCreateModal}
                refreshCourses={refreshCourses}
            />
        </Box>
    )
}