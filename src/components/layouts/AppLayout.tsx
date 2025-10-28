'use client';

import React from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    useScrollTrigger,
    Slide,
    useTheme,
    useMediaQuery, Badge
} from '@mui/material';
import {MobileNavBar} from "@/components/layouts/MobileNavBar";
import Image from 'next/image'

interface Props {
    children: React.ReactNode;
}

function HideOnScroll({children}: { children: React.ReactElement }) {
    const trigger = useScrollTrigger();

    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
}

export function AppLayout({children}: Props) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
            <HideOnScroll>
                <AppBar
                    position="fixed"
                    sx={{
                        zIndex: (theme) => theme.zIndex.drawer + 1,
                        backgroundColor: 'background.paper',
                        color: 'text.primary',
                        boxShadow: 1
                    }}
                >
                    <Toolbar>
                        <Image
                            src="/web-app-manifest-192x192.png"
                            width={50}
                            height={50}
                            alt="Logo"
                        />
                        <Typography variant="h6" component="div" sx={{flexGrow: 1}}>
                            Teacher Portal
                        </Typography>
                        {!isMobile && (
                            <Box sx={{display: 'flex', gap: 2}}>
                                <Typography variant="body1">Dashboard</Typography>
                                <Typography variant="body1">Lessons</Typography>
                                <Typography variant="body1">Students</Typography>
                            </Box>
                        )}
                    </Toolbar>
                </AppBar>
            </HideOnScroll>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    pt: {xs: 8, md: 9},
                    pb: {xs: 8, md: 2},
                    minHeight: '100vh'
                }}
            >
                {children}
            </Box>

            {isMobile && <MobileNavBar/>}
        </Box>
    );
}