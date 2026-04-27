import {Box, Card, Fade, Stack, Typography, useMediaQuery, useTheme} from "@mui/material";
import Image from "next/image";
import {PORTAL_TITLE} from "@/constants";
import React, {useEffect, useState} from "react";
import {useThemeCustom} from "@/components/ThemeRegistry/EmotionCache";
import LogoIcon from "@/components/icons/LogoIcon";

const AuthContainer = ({children}: any) => {
    const theme = useTheme();

    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isLight = theme.palette.mode === 'light';

    const [formVisible, setFormVisible] = useState(false);
    const {mode, toggleTheme} = useThemeCustom();

    const ImageBackground = () => (
        <>
            <Image
                src="/auth_bg_my.png"
                alt="Фон"
                fill
                priority
                style={{
                    objectFit: isMobile ? 'cover' : 'fill',
                    filter: 'blur(10px)',
                    transform: isLight
                        ? 'rotate(180deg)'
                        : 'rotate(0deg)',
                    zIndex: 0,
                }}
            />

            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'background.default',
                    opacity: 0.6,
                    zIndex: 1,
                }}
            />
        </>
    );


    useEffect(() => {
        setFormVisible(!formVisible);
    }, []);


    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
            }}
        >
            <Stack direction="row" spacing={0}
                   sx={{
                       width: '100%',
                       height: '100vh',
                       display: {xs: 'none', md: 'flex'},
                       flexDirection: 'row',
                       justifyContent: 'space-between',
                       alignItems: 'center',
                   }}
            >
                <Box
                    sx={{
                        position: 'relative',
                        width: {md: '50%', lg: '65%'},
                        height: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'column',
                        overflow: 'hidden',
                    }}
                >
                    <ImageBackground/>

                    <Box
                        sx={{
                            position: 'relative',
                            zIndex: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: 2,
                        }}
                    >
                        <Box
                            onClick={toggleTheme}
                            sx={{
                                transition: 'all 0.2s ease-in-out',
                                color: 'text.primary',
                                width: {md: 300, lg: 500},
                                '&:hover': {
                                    scale: 1.03
                                }
                            }}>
                            <LogoIcon size={'inherit'} />
                        </Box>


                        <Typography variant="h1" color="textPrimary">
                            {PORTAL_TITLE}
                        </Typography>
                    </Box>
                </Box>
                <Fade in={formVisible} timeout={600}>
                    <Box
                        sx={{
                            px: {md: 5, lg: 10},
                            width: {md: '50%', lg: '35%'},
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            bgcolor: 'background.default',
                        }}
                    >
                        {children}
                    </Box>
                </Fade>
            </Stack>
            <Box
                sx={{
                    position: 'relative',
                    height: '100vh',
                    width: '100%',
                    alignItems: 'center',
                    overflow: 'hidden',
                    display: {xs: 'flex', md: 'none'},
                }}
            >
                <ImageBackground/>

                <Fade in={formVisible} timeout={600}>
                    <Card
                        elevation={0}
                        sx={{
                            position: 'relative',
                            zIndex: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            width: '100%',
                            maxWidth: 420,
                            mx: 'auto',
                            p: 4,
                        }}
                    >
                        {children}
                    </Card>
                </Fade>
            </Box>
        </Box>
    );
}

export default AuthContainer;