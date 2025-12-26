'use client';

import {useParams, useRouter} from "next/navigation";
import {Avatar, Box, Button, Card, CardContent, CardMedia, Skeleton, Typography, useMediaQuery} from "@mui/material";
import React, {useEffect, useState} from "react";
import {coursesApi} from "@/app/lib/apiClient";
import type {ICourse} from "@/types/course.interface";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {theme} from "@theme/theme";
import CoursePageSkeleton from "@/app/(app)/course/[id]/components/coursePageSkeleton";

const DEFAULT_COURSE_IMAGE = "/course_default.png";

export default function CoursePage() {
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
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const refreshCourse = async () => {
        if (!id) {
            return
        }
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

    useEffect(() => {
        refreshCourse();
    }, []);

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

    const imageSrc = course.imageUrl || DEFAULT_COURSE_IMAGE;

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                pt: {xs: 2, md: 4}
            }}
        >
            {/* Кнопка Назад */}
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
                {/* Основной блок курса */}
                <Card
                    elevation={0}
                    sx={{
                        borderRadius: 3,
                        overflow: 'hidden',
                        bgcolor: 'background.paper',
                        boxShadow: 2
                    }}
                >
                    {/* Изображение курса */}
                    <Box sx={{position: 'relative', height: {xs: 200, md: 320}}}>
                        <Avatar
                            src={imageSrc}
                            variant="square"
                            sx={{
                                width: '100%',
                                height: '100%',
                                bgcolor: 'primary.main',
                            }}
                        >
                            {course.title}
                        </Avatar>
                    </Box>

                    {/* Контент курса */}
                    <CardContent sx={{p: {xs: 3, md: 4}}}>
                        <Typography
                            variant={isMobile ? "h5" : "h4"}
                            component="h1"
                            gutterBottom
                            sx={{
                                fontWeight: 700,
                                color: 'text.primary',
                                mb: 2
                            }}
                        >
                            {course.title}
                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{
                                lineHeight: 1.6,
                                fontSize: {xs: '1rem', md: '1.1rem'}
                            }}
                        >
                            {course.description}
                        </Typography>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}