'use client';

import {useState} from 'react';
import type {ICourse} from "@/types/course.interface";
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box, Skeleton,
} from "@mui/material";
import {useRouter} from "next/navigation";
import {truncateText} from "@/utils/truncateText";

export interface Props {
    course: ICourse;
}

export default function CourseCard({course}: Props) {
    const router = useRouter();
    const [loaded, setLoaded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        router.push(`/course/${course.id}`);
    };

    return (
        <Card
            onClick={handleClick}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                    cursor: 'pointer',
                    transform: 'translateY(-5px)',
                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.15)',
                },
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: (theme) => theme.palette.primary.main,
                    transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 0.3s ease',
                    zIndex: 1,
                },
                '&:hover::before': {
                    background: 'primary.dark',
                }
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Box sx={{position: 'relative'}}>
                {!loaded && (
                    <Skeleton
                        variant="rectangular"
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            borderRadius: 1
                        }}
                        animation="wave"
                    />
                )}

                <CardMedia
                    component="img"
                    height="200"
                    image={course.imageUrl ? course.imageUrl : '/course_default.png'}
                    alt={course.title}
                    onLoad={() => setLoaded(true)}
                    sx={{
                        width: '100%',
                        height: 200,
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'opacity 0.4s ease, transform 0.3s ease',
                        opacity: loaded ? 1 : 0,
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                        position: 'relative',
                        '&::after': {
                            content: '""',
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '60%',
                            background: (theme) =>
                                `linear-gradient(to top, ${theme.palette.primary.dark}, transparent)`,
                            opacity: isHovered ? 1 : 0,
                            transition: 'opacity 0.3s ease',
                        }
                    }}
                />
            </Box>

            <CardContent sx={{flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column'}}>
                <Typography
                    variant="h6"
                    component="h2"
                    gutterBottom
                    sx={{
                        fontWeight: 'bold',
                        minHeight: '64px',
                        display: 'flex',
                        alignItems: 'center',
                        lineHeight: 1.3
                    }}
                >
                    {course.title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 2,
                        flexGrow: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        whiteSpace: 'pre-line',
                        overflowWrap: 'break-word',
                    }}
                >
                    {truncateText(course.description, 70)}
                </Typography>
            </CardContent>
        </Card>
    );
}