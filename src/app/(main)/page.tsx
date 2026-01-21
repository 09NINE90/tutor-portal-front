'use client';

import React from 'react';
import {
    Box,
    Button,
    Container,
    Divider,
    Grid,
    Paper,
    Stack,
    Typography,
    useTheme
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import Link from "next/link";
import {PORTAL_TITLE} from "@/constants";

const LandingPage = () => {
    const theme = useTheme();

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: alpha(theme.palette.primary.main, 0.03),
                    zIndex: 0
                }
            }}
        >
            {/* Hero - центрированный */}
            <Box sx={{pt: {xs: 8, md: 16}, pb: 12, position: 'relative', zIndex: 1}}>
                <Container maxWidth="lg">
                    <Stack spacing={4} alignItems="center" sx={{textAlign: 'center'}}>
                        <Stack spacing={2} alignItems="center" sx={{textAlign: 'center'}}>
                            <Typography
                                variant="h1"
                                fontWeight={800}
                                sx={{
                                    fontSize: {xs: '2.8rem', md: '4.5rem', lg: '5.5rem'},
                                    lineHeight: 1.1,
                                    maxWidth: 800,
                                    mx: 'auto'
                                }}
                            >
                                {PORTAL_TITLE}
                            </Typography>
                            <Typography
                                variant="h1"
                                color="primary.main"
                                fontWeight={800}
                                sx={{
                                    fontSize: {xs: '2rem', md: '3.5rem', lg: '4rem'},
                                    lineHeight: 1.1
                                }}
                            >
                                платформа для репетиторов
                            </Typography>
                        </Stack>

                        <Typography
                                variant="h4"
                                color="text.secondary"
                                sx={{
                                fontWeight: 400,
                                maxWidth: 600,
                                lineHeight: 1.5,
                                mx: 'auto'
                            }}
                            >
                                Создавайте курсы и задания как в Google Classroom.
                                Полный контроль над обучением ваших учеников.
                        </Typography>

                        <Stack direction={{xs: 'column', md: 'row'}} spacing={3}>
                            <Button
                                variant="contained"
                                size="large"
                                component={Link}
                                href="/auth/register"
                                sx={{
                                    px: 6,
                                    py: 2,
                                    fontSize: '1.2rem',
                                    fontWeight: 700,
                                    borderRadius: 3,
                                    boxShadow: 0,
                                    minWidth: 200
                                }}
                            >
                                Начать бесплатно
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                component={Link}
                                href="/auth/login"
                                sx={{
                                    px: 6,
                                    py: 2,
                                    fontSize: '1.1rem',
                                    borderRadius: 3,
                                    borderWidth: 2,
                                    minWidth: 180
                                }}
                            >
                                Войти
                            </Button>
                        </Stack>

                        <Typography variant="body1" color="text.secondary" sx={{opacity: 0.8}}>
                            Уже используется 500+ репетиторами в России
                        </Typography>
                    </Stack>
                </Container>
            </Box>

            {/* Преимущества - 3 колонки */}
            <Box sx={{py: 12, position: 'relative', zIndex: 1}}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h3"
                        align="center"
                        sx={{fontWeight: 700, mb: 8}}
                    >
                        Почему выбирают {PORTAL_TITLE}?
                    </Typography>

                    <Grid container spacing={6}>
                        {[
                            {
                                title: 'Простота Google Classroom',
                                desc: 'Интерфейс, который знают все. Создание курсов за 2 минуты.',
                                icon: '🚀'
                            },
                            {
                                title: 'Полный функционал',
                                desc: 'Задания, тесты, файлы, уведомления. Всё в одном месте.',
                                icon: '✅'
                            },
                            {
                                title: 'Русскоязычная платформа',
                                desc: 'Для репетиторов России. Локализация и поддержка 24/7.',
                                icon: '🇷🇺'
                            }
                        ].map((advantage, index) => (
                            <Grid size={{xs: 12, md: 4}} key={index}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 6,
                                        height: '100%',
                                        borderRadius: 4,
                                        bgcolor: 'background.paper',
                                        border: `1px solid ${alpha(theme.palette.divider, 0.12)}`,
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            boxShadow: 8,
                                            transform: 'translateY(-4px)',
                                            borderColor: theme.palette.primary.main
                                        },
                                        textAlign: 'center'
                                    }}
                                >
                                    <Typography variant="h2" sx={{mb: 3}}>
                                        {advantage.icon}
                                    </Typography>
                                    <Typography variant="h5" fontWeight={700} gutterBottom sx={{mb: 2}}>
                                        {advantage.title}
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        {advantage.desc}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Как это работает */}
            <Box sx={{py: 12, bgcolor: alpha(theme.palette.primary.main, 0.02)}}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h3"
                        align="center"
                        sx={{fontWeight: 700, mb: 8}}
                    >
                        Создать курс за 3 шага
                    </Typography>

                    <Grid container spacing={4} alignItems="center">
                        {[
                            {
                                step: '1',
                                title: 'Создайте курс',
                                desc: 'Добавьте название, описание и пригласите учеников'
                            },
                            {
                                step: '2',
                                title: 'Добавьте занятия',
                                desc: 'Структурируйте материал по урокам и темам'
                            },
                            {
                                step: '3',
                                title: 'Задавайте уроки',
                                desc: 'Текстовые задания, тесты, файлы — всё готово!'
                            }
                        ].map((step, index) => (
                            <Grid size={{xs: 12, md: 4}} key={index}>
                                <Paper
                                    elevation={4}
                                    sx={{
                                        p: 5,
                                        borderRadius: 3,
                                        position: 'relative',
                                        bgcolor: 'white',
                                        textAlign: 'center'
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 64,
                                            height: 64,
                                            borderRadius: '50%',
                                            bgcolor: 'primary.main',
                                            color: 'white',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.8rem',
                                            fontWeight: 700,
                                            mx: 'auto',
                                            mb: 3
                                        }}
                                    >
                                        {step.step}
                                    </Box>
                                    <Typography variant="h6" fontWeight={700} gutterBottom>
                                        {step.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {step.desc}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Финальный CTA */}
            <Box sx={{py: 12, position: 'relative', zIndex: 1}}>
                <Container maxWidth="lg">
                    <Paper
                        elevation={12}
                        sx={{
                            p: {xs: 6, md: 10},
                            borderRadius: 4,
                            textAlign: 'center',
                            bgcolor: 'background.paper'
                        }}
                    >
                        <Typography variant="h3" sx={{mb: 3, fontWeight: 700}}>
                            Присоединяйтесь к тысячам репетиторов
                        </Typography>
                        <Typography variant="h6" color="text.secondary" sx={{mb: 5, maxWidth: 500, mx: 'auto'}}>
                            Начните бесплатно. Без карты. Отменить можно в любой момент.
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            component={Link}
                            href="/auth/register"
                            sx={{
                                px: 8,
                                py: 2.5,
                                fontSize: '1.3rem',
                                fontWeight: 700,
                                borderRadius: 3,
                                boxShadow: 0,
                                minWidth: 250
                            }}
                        >
                            Создать аккаунт бесплатно
                        </Button>
                    </Paper>
                </Container>
            </Box>

            {/* Footer */}
            <Box sx={{py: 6, bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider'}}>
                <Container maxWidth="lg">
                    <Stack spacing={2} alignItems="center">
                        <Typography variant="h6" fontWeight={600}>
                            {PORTAL_TITLE}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            © 2026 {PORTAL_TITLE}. Все права защищены. Разработано в России.
                        </Typography>
                        <Divider sx={{width: 200}}/>
                        <Typography variant="caption" color="text.secondary">
                            Powered by @razumoff
                        </Typography>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
};

export default LandingPage;
