'use client';

import Grid from '@mui/material/Grid';
import CourseCard from "@/app/(app)/courses/components/courseCard";
import React, {useEffect, useState} from "react";
import EmptyState from "@/app/(app)/courses/components/emptyCourses";
import {api} from "@/app/lib/apiClient";
import type {ICourse} from "@/types/course.interface";
import CourseGridSkeleton from "@/app/(app)/courses/components/courseGridSkeleton";
import CreateCourseCard from "@/app/(app)/courses/components/createCourseCard";
import ModalCourse from "@/app/(app)/courses/components/modalCourse";

export default function Page() {
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [courses, setCourses] = useState<ICourse[]>([]);
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const refreshCourses = async () => {
        try {
            const res = await api.get<ICourse[]>('/courses');
            setCourses(res.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        refreshCourses();
    }, []);

    if (courses.length === 0 && !loading) {
        return (
            <EmptyState refreshCourses={refreshCourses}/>
        )
    }

    if (error) {
        throw error;
    }

    if (loading) {
        return (
            <CourseGridSkeleton/>
        );
    }

    return (
        <>
            <Grid container spacing={3} p={2}>
                <Grid size={{xs: 12, sm: 6, md: 2}}>
                    <CreateCourseCard onClick={() => setOpenCreateModal(true)}/>
                </Grid>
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