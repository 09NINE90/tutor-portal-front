'use client';

import Grid from '@mui/material/Grid';
import CourseCard from "@/app/(app)/courses/components/courseCard";
import React, {useEffect, useState} from "react";
import EmptyState from "@/app/(app)/courses/components/emptyCourses";
import type {ICourse, IDashboardCoursesResponse} from "@/types/course.interface";
import CourseGridSkeleton from "@/app/(app)/courses/components/courseGridSkeleton";
import CreateCourseCard from "@/app/(app)/courses/components/createCourseCard";
import ModalCourse from "@/app/(app)/courses/components/modalCourse";
import {coursesApi} from "@/app/lib/apiClient";

export default function Page() {
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [isTutor, setIsTutor] = useState<boolean>(false);
    const [courses, setCourses] = useState<ICourse[]>([]);
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const refreshCourses = async () => {
        setError(null);
        setLoading(true);
        try {
            const res = await coursesApi.get<IDashboardCoursesResponse>('/dashboard');
            setCourses(res.data.courses);
            setIsTutor(res.data.isTutor)
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        refreshCourses();
    }, []);

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <CourseGridSkeleton/>
        );
    }

    if (courses.length === 0) {
        return (
            <EmptyState isTutor={isTutor} refreshCourses={refreshCourses}/>
        )
    }

    return (
        <>
            <Grid container spacing={3} p={2}>
                {isTutor && (
                    <Grid size={{xs: 12, sm: 6, md: 2}}>
                        <CreateCourseCard onClick={() => setOpenCreateModal(true)}/>
                    </Grid>
                )}
                {courses.map(course => (
                    <Grid
                        key={course.id}
                        size={{xs: 12, sm: 6, md: 2}}
                    >
                        <CourseCard course={course}/>
                    </Grid>
                ))}
            </Grid>
            <ModalCourse
                open={openCreateModal}
                setOpen={setOpenCreateModal}
                refreshCourses={refreshCourses}
            />
        </>
    )
}