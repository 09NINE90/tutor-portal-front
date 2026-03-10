'use client'

import {Avatar, Box, Card, CardContent, Skeleton, Stack, Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import type {ICourse} from "@/types/course.interface";
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import PanoramaOutlinedIcon from "@mui/icons-material/PanoramaOutlined";

interface Props {
    isMobile: boolean;
    course: ICourse;
}


const CourseTitleBlock = ({isMobile, course}: Props) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        setImageLoaded(false);
    }, [course.imageUrl]);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    return (
        <Card
            elevation={0}
            sx={{
                overflow: 'hidden',
            }}
        >
            <Box sx={{position: 'relative', height: {xs: 200, md: 320}}}>
                {!imageLoaded && course.imageUrl && (
                    <Skeleton
                        variant='rectangular'
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            zIndex: 1,
                            bgcolor: 'background.paper',
                        }}
                        animation="wave"
                    />
                )}
                <Avatar
                    src={course.imageUrl || undefined}
                    onLoad={course.imageUrl ? handleImageLoad : undefined}
                    variant="square"
                    sx={{
                        width: '100%',
                        height: '100%',
                        opacity: (imageLoaded || !course.imageUrl) ? 1 : 0,
                        bgcolor: 'background.paper',
                        '& img': {
                            objectFit: 'cover',
                            objectPosition: 'center 10%',
                        },
                    }}
                >
                    <PanoramaOutlinedIcon sx={{fontSize: {xs: 100, md: 150}, color: 'text.secondary'}}/>
                    {/*<Stack direction="column" spacing={2}*/}
                    {/*       sx={{*/}
                    {/*           borderRadius: 3,*/}
                    {/*           width: '100%',*/}
                    {/*           height: '100%',*/}
                    {/*           border: '2px dashed',*/}
                    {/*           borderColor: 'primary.main',*/}
                    {/*           textAlign: 'center',*/}
                    {/*           alignItems: 'center',*/}
                    {/*           justifyContent: 'center',*/}
                    {/*       }}*/}
                    {/*>*/}
                    {/*    <AddPhotoAlternateOutlinedIcon*/}
                    {/*        sx={{*/}
                    {/*            fontSize: 80,*/}
                    {/*            color: 'text.secondary',*/}
                    {/*            transition: 'all 0.2s ease-in-out'*/}
                    {/*        }}*/}
                    {/*    />*/}
                    {/*    <Typography variant='body1' color='textSecondary'>*/}
                    {/*        Загрузите изображение*/}
                    {/*    </Typography>*/}
                    {/*</Stack>*/}
                </Avatar>
            </Box>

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
    )
}

export default CourseTitleBlock;