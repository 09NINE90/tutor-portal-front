'use client';

import {useState} from 'react';
import type {ICourse} from "@/types/course.interface";
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box, Skeleton, Fade,
} from "@mui/material";
import {useRouter} from "next/navigation";
import PanoramaOutlinedIcon from '@mui/icons-material/PanoramaOutlined';

export interface Props {
    course: ICourse;
    animatedCourses: {[key: string]: boolean}
}

export default function CourseCard({course, animatedCourses}: Props) {
    const router = useRouter();
    const [loaded, setLoaded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        router.push(`/course/${course.id}`);
    };

    return (
        <Fade
            in={animatedCourses[course.id] || false}
            timeout={{enter: 600, exit: 300}}
            style={{height: '100%'}}
        >
            <Card
                elevation={0}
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
                    {!loaded && course.imageUrl && (
                        <Skeleton
                            variant="rectangular"
                            sx={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                borderRadius: 1,
                                bgcolor: 'background.paper',
                            }}
                            animation="wave"
                        />
                    )}
                    {course.imageUrl ? (
                            <CardMedia
                                component="img"
                                height="200"
                                image={course.imageUrl}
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
                        )
                        : (
                            <Box
                                sx={{
                                    width: '100%',
                                    height: 200,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <PanoramaOutlinedIcon sx={{fontSize: 100, color: 'text.secondary'}}/>
                            </Box>
                        )}
                </Box>

                <CardContent sx={{flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column'}}>
                    <Typography
                        variant="h6"
                        gutterBottom
                        noWrap
                        sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            width: '100%',
                            alignItems: 'center',
                        }}
                    >
                        {course.title}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {course.description}
                    </Typography>
                </CardContent>
            </Card>
        </Fade>
    );
}