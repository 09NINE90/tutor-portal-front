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
import {usePathname, useRouter} from "next/navigation";
import {useThemeCustom} from "@/components/ThemeRegistry/EmotionCache";
import Link from 'next/link';
import {Link as MuiLink} from '@mui/material';
import {navItems} from "../routes/navItems";
import {logoutUser} from "@/app/api/apiClient";
import {PORTAL_TITLE} from "@/constants";
import Footer from "@/components/utils/Footer";
import LogoIcon from "@/components/icons/LogoIcon";
import MoonIcon from "@/components/icons/MoonIcon";
import SunIcon from "@/components/icons/SunIcon";
import SignOutIcon from "@/components/icons/SignOutIcon";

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
    const pathname = usePathname();

    const handleLogoClick = () => {
        router.push('/courses');
    };

    const handleLogoutClick = async () => {
        const isLogout = await logoutUser();
        if (isLogout) {
            router.push('/auth/login');
        }
    }

    const isActive = (href: string) =>
        href === '/'
            ? pathname === '/'
            : pathname.startsWith(href);

    return (
        <Box sx={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
            <HideOnScroll>
                <AppBar
                    elevation={0}
                    position="fixed"
                    sx={{
                        zIndex: (theme) => theme.zIndex.drawer + 1,
                        backgroundColor: 'background.paper',
                        color: 'text.primary',
                        boxShadow: '0 4px 20px 0 rgba(0,0,0,0.4)',
                        maxHeight: '100vh'
                    }}
                >
                    <Toolbar>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexGrow: 1,
                            '&:hover': {cursor: 'pointer'},
                            gap: 1
                        }}
                             onClick={handleLogoClick}
                        >
                            <Box sx={{display: 'flex', color: 'text.primary', width: 30, alignItems: 'center'}}>
                                <LogoIcon size={'inherit'}/>
                            </Box>
                            <Typography variant="h5" sx={{flexGrow: 1}}>
                                {PORTAL_TITLE}
                            </Typography>
                        </Box>
                        {!isMobile && (
                            <Box sx={{display: 'flex', gap: 2}}>
                                {navItems.map(item => (
                                    <MuiLink
                                        key={item.href}
                                        component={Link}
                                        href={item.href}
                                        underline="none"
                                        color="text.primary"
                                        sx={{
                                            typography: 'body1',
                                            px: 1,
                                            py: 0.5,
                                            borderRadius: 1,
                                            color: isActive(item.href)
                                                ? 'primary.main'
                                                : 'text.secondary',
                                            '&:hover': {
                                                bgcolor: 'action.hover',
                                                color: 'primary.main',
                                            },
                                        }}
                                    >
                                        {item.label}
                                    </MuiLink>
                                ))}
                            </Box>
                        )}
                        <Tooltip title={`Переключить на ${mode === 'light' ? 'тёмную' : 'светлую'} тему`}>
                            <IconButton
                                onClick={toggleTheme}
                                sx={{
                                    ml: 1,
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '&:hover': {
                                        scale: 1.15
                                    }
                                }}
                            >
                                {mode === 'light' ?
                                    <MoonIcon color={theme.palette.text.primary}/>
                                    :
                                    <SunIcon color={theme.palette.text.primary}/>
                                }
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Выйти">
                            <IconButton
                                onClick={handleLogoutClick}
                                sx={{
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '&:hover': {
                                        scale: 1.15
                                    }
                                }}
                            >
                                <SignOutIcon color={theme.palette.text.primary}/>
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
                    minHeight: '100vh',
                    overflowY: 'auto',
                }}
            >
                {children}
            </Box>
            <Footer/>
            {
                isMobile && <MobileNavBar/>
            }
        </Box>
    )
        ;
}