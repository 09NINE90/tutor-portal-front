'use client';

import {Box, Card, CardContent, Skeleton, useMediaQuery} from "@mui/material";
import React from "react";
import {theme} from "@theme/theme";

export default function CoursePageSkeleton() {
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{minHeight: '100vh', bgcolor: 'background.default', pt: {xs: 2, md: 4}}}>
            {/* Скелетон кнопки Назад */}
            <Skeleton
                variant="rectangular"
                sx={{
                    ml: 3,
                    height: 40,
                    width: 120,
                    position: 'absolute',
                    display: isMobile ? 'none' : 'block',
                    borderRadius: 1,
                    bgcolor: 'background.paper',
                }}
            />

            <Box sx={{maxWidth: {xs: '100%', sm: '80%'}, mx: 'auto', px: {xs: 2, md: 4}}}>
                {/* Скелетон карточки курса */}
                <Card elevation={0}
                      sx={{borderRadius: 3, overflow: 'hidden', bgcolor: 'background.paper', boxShadow: 2}}>
                    {/* Скелетон изображения */}
                    <Skeleton
                        variant="rectangular"
                        sx={{height: {xs: 200, md: 320, bgcolor: 'background.paper',}}}
                    />

                    {/* Скелетон контента */}
                    <CardContent sx={{p: {xs: 3, md: 4}}}>
                        {/* Скелетон заголовка */}
                        <Skeleton
                            variant="text"
                            sx={{
                                fontSize: {xs: '2rem', md: '2.5rem'},
                                fontWeight: 700,
                                height: {xs: 40, md: 50},
                                mb: 2
                            }}
                        />

                        {/* Скелетон описания (3 строки) */}
                        <Skeleton variant="text" sx={{height: 20, width: '90%'}}/>
                        <Skeleton variant="text" sx={{height: 20, width: '80%'}}/>
                        <Skeleton variant="text" sx={{height: 20, width: '95%'}}/>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    )
}