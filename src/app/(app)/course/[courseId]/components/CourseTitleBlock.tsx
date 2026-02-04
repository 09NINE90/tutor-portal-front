import {Avatar, Box, Card, CardContent, Typography} from "@mui/material";
import React from "react";
import type {ICourse} from "@/types/course.interface";
import {DEFAULT_COURSE_IMAGE} from "@/constants";

interface Props {
    isMobile: boolean;
    course: ICourse;
}


const CourseTitleBlock = ({isMobile, course}: Props) => {

    const imageSrc = course.imageUrl || DEFAULT_COURSE_IMAGE;

    return (
        <Card
            elevation={0}
            sx={{
                overflow: 'hidden',
            }}
        >
            <Box sx={{position: 'relative', height: {xs: 200, md: 320}}}>
                <Avatar
                    src={imageSrc}
                    variant="square"
                    sx={{
                        width: '100%',
                        height: '100%',
                        '& img': {
                            objectFit: 'cover',
                            objectPosition: 'center 10%',
                        },
                    }}
                >
                    {course.title}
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