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
    useMediaQuery,
    Tooltip,
    IconButton
} from '@mui/material';
import {MobileNavBar} from "@/components/layouts/MobileNavBar";
import Image from 'next/image'
import {useRouter} from "next/navigation";
import {useThemeCustom} from "@/components/ThemeRegistry/EmotionCache";
import {Brightness4, Brightness7} from "@mui/icons-material";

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
    const {mode, toggleTheme} = useThemeCustom();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const router = useRouter();

    const handleLogoClick = () => {
        router.push('/');
    };

    return (
        <Box sx={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
            <HideOnScroll>
                <AppBar
                    position="fixed"
                    sx={{
                        zIndex: (theme) => theme.zIndex.drawer + 1,
                        backgroundColor: 'background.paper',
                        color: 'text.primary',
                        boxShadow: 3
                    }}
                >
                    <Toolbar>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexGrow: 1,
                            '&:hover': {cursor: 'pointer'}
                        }}
                             onClick={handleLogoClick}
                        >
                            <Image
                                src="/logo.png"
                                width={50}
                                height={50}
                                alt="Logo"
                            />
                            <Typography variant="h5" component="div" sx={{flexGrow: 1}}>
                                Teacher Portal
                            </Typography>
                        </Box>
                        {!isMobile && (
                            <Box sx={{display: 'flex', gap: 2}}>
                                <Typography variant="body1">Dashboard</Typography>
                                <Typography variant="body1">Lessons</Typography>
                                <Typography variant="body1">Students</Typography>
                            </Box>
                        )}
                        <Tooltip title={`Переключить на ${mode === 'light' ? 'тёмную' : 'светлую'} тему`}>
                            <IconButton
                                onClick={toggleTheme}
                                color="inherit"
                                sx={{ml: 1}}
                            >
                                {mode === 'light' ? <Brightness4/> : <Brightness7/>}
                            </IconButton>
                        </Tooltip>
                    </Toolbar>
                </AppBar>
            </HideOnScroll>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    pt: {xs: 8, md: 9},
                    pb: {xs: 8, md: 2},
                    bgcolor: 'background.default',
                    minHeight: '100vh'
                }}
            >
                {children}
            </Box>

            {isMobile && <MobileNavBar/>}
        </Box>
    );
}