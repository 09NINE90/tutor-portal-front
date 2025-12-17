'use client';

import {useState} from 'react';
import type {ICourse} from "@/types/course.interface";
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
} from "@mui/material";

export interface Props {
    course: ICourse;
}

export default function CourseCard({course}: Props) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.15)',
                },
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
                    transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 0.3s ease',
                    zIndex: 1,
                }
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Box sx={{position: 'relative'}}>
                <CardMedia
                    component="img"
                    height="200"
                    image={course.imageUrl ? course.imageUrl : '/course_default.png'}
                    alt={course.title}
                    sx={{
                        transition: 'opacity 0.5s ease, transform 0.3s ease',
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                        position: 'relative',
                        '&::after': {
                            content: '""',
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '40%',
                            background: 'linear-gradient(transparent, rgba(0,0,0,0.1))',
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
                        overflow: 'hidden'
                    }}
                >
                    {course.description}
                </Typography>
            </CardContent>
        </Card>
    );
}