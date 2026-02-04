'use client';

import {useParams} from "next/navigation";
import {
    Box,
    useMediaQuery
} from "@mui/material";
import React, {useEffect, useState} from "react";
import {courseApi} from "@/app/lib/apiClient";
import {emptyCourse, type EnrollmentStatus, type ICourse, type ICoursePage} from "@/types/course.interface";
import {theme} from "@theme/theme";
import CoursePageSkeleton from "@/app/(app)/course/[courseId]/components/skeletons/coursePageSkeleton";
import CourseTasksList from "@/app/(app)/course/[courseId]/components/CourseTasksList";
import CourseMembersList from "@/app/(app)/course/[courseId]/components/CourseMembersList";
import CourseTitleBlock from "@/app/(app)/course/[courseId]/components/CourseTitleBlock";
import PageContainer from "@/components/PageContainer";
import PageByStatus from "@/app/(app)/course/[courseId]/components/PageByStatus";

const CoursePage = () => {
    const params = useParams();
    const id = params.courseId as string;
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [course, setCourse] = useState<ICourse>(emptyCourse);
    const [isTutor, setIsTutor] = useState<boolean>(false);
    const [courseStatus, setCourseStatus] = useState<EnrollmentStatus | null>(null);
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const refreshCourse = async () => {
        if (!id) return;
        setError(null);
        setLoading(true);
        try {
            const res = await courseApi.get<ICoursePage>(`/${id}`);
            setCourseStatus(res.data.status);
            setIsTutor(res.data.isTutor);
            setCourse(res.data.course);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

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

    if (!isTutor && courseStatus && courseStatus !== 'ACTIVE') {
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
                />
                <Box sx={{
                    display: 'flex',
                    flexDirection: {xs: 'column', lg: 'row'},
                    gap: 4,
                    mt: 4,
                }}>
                    <Box sx={{
                        width: {xs: '100%', lg: '25%'},
                        flexShrink: 0,
                        height: {xs: 'auto', lg: '100%'}
                    }}>
                        <CourseMembersList
                            courseId={id}
                            isTutor={isTutor}
                        />
                    </Box>
                    <Box sx={{
                        flex: 1,
                        width: {xs: '100%', lg: '70%'},
                        height: {xs: 'auto', lg: '100%'}
                    }}>
                        <CourseTasksList
                            courseId={id}
                            isTutor={isTutor}
                        />
                    </Box>
                </Box>
            </Box>
        </PageContainer>
    );
};

export default CoursePage;