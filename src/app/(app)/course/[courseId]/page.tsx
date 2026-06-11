'use client';

import {useParams} from "next/navigation";
import {
    Box,
    useMediaQuery
} from "@mui/material";
import React, {useEffect, useState} from "react";
import {coursesApi} from "@/app/api/apiClient";
import {emptyCourse, type EnrollmentStatus, type ICourse, type ICoursePage} from "@/types/course.interface";
import {theme} from "@theme/theme";
import CoursePageSkeleton from "@/app/(app)/course/[courseId]/components/skeletons/coursePageSkeleton";
import CourseTasksList from "@/app/(app)/course/[courseId]/components/CourseTasksList";
import CourseMembersList from "@/app/(app)/course/[courseId]/components/CourseMembersList";
import CourseTitleBlock from "@/app/(app)/course/[courseId]/components/CourseTitleBlock";
import PageContainer from "@/components/PageContainer";
import PageByStatus from "@/app/(app)/course/[courseId]/components/PageByStatus";
import {getPermissions} from "@/app/api/apiFactory";

const CoursePage = () => {
    const params = useParams();
    const id = params.courseId as string;
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [course, setCourse] = useState<ICourse>(emptyCourse);
    const [courseStatus, setCourseStatus] = useState<EnrollmentStatus | null>(null);
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const canCreateTask = () => {
        return getPermissions().includes('TASK_CREATE');
    };

    const canInviteUser = () => {
        return getPermissions().includes('COURSE_INVITE_SEND');
    };

    const isInvitedUser = () => {
        return getPermissions().includes('COURSE_READ_ENROLLED');
    };

    const refreshCourse = async () => {
        if (!id) return;
        setError(null);
        setLoading(true);
        try {
            const res = await coursesApi.get<ICoursePage>(`/${id}`);
            setCourseStatus(res.data.status);
            setCourse(res.data.course);
            await coursesApi.put(`/${id}/view`);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    const handleCourseUpdate = (updatedCourse: ICourse) => {
        console.log("Курс обновлен:", updatedCourse);
        setCourse(updatedCourse);
    };


    useEffect(() => {
        refreshCourse();
    }, []);

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <CoursePageSkeleton/>
        );
    }

    if (isInvitedUser() && courseStatus && courseStatus !== 'ACTIVE') {
        return (
            <PageContainer>
                <Box sx={{maxWidth: {xs: '100%', sm: '80%'}, mx: 'auto', px: {xs: 2, md: 4}}}>
                    <PageByStatus
                        status={courseStatus}
                        setCourseStatus={setCourseStatus}
                        course={course}
                    />
                </Box>
            </PageContainer>
        )
    }


    return (
        <PageContainer>
            <Box sx={{maxWidth: {xs: '100%', sm: '80%'}, mx: 'auto', px: {xs: 2, md: 4}}}>
                <CourseTitleBlock
                    isMobile={isMobile}
                    course={course}
                    onCourseUpdate={handleCourseUpdate}
                />
                <Box sx={{
                    display: 'flex',
                    flexDirection: {xs: 'column', lg: 'row'},
                    gap: {xs: 2, md: 3},
                    mt: {xs: 2, md: 3},
                }}>
                    <Box sx={{
                        width: {xs: '100%', lg: '25%'},
                        flexShrink: 0,
                        height: {xs: 'auto', lg: '100%'}
                    }}>
                        <CourseMembersList
                            courseId={id}
                            canInviteUser={canInviteUser()}
                        />
                    </Box>
                    <Box sx={{
                        flex: 1,
                        width: {xs: '100%', lg: '70%'},
                        height: {xs: 'auto', lg: '100%'}
                    }}>
                        <CourseTasksList
                            courseId={id}
                            canCreateTask={canCreateTask()}
                        />
                    </Box>
                </Box>
            </Box>
        </PageContainer>
    );
};

export default CoursePage;