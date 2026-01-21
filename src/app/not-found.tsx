'use client';

import Link from 'next/link';
import {Button, Container, Stack, Typography} from '@mui/material';
import {ArrowBack} from '@mui/icons-material';
import {useRouter} from "next/navigation";

export default function NotFound() {
    const router = useRouter();

    const handleBack = () => {
        router.back();
    };

    return (
        <Container maxWidth="sm" sx={{py: 8, textAlign: 'center'}}>
            <Typography variant="h2" fontWeight={700} gutterBottom>
                404
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{mb: 4}}>
                Страница не найдена
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{mb: 6}}>
                К сожалению, запрашиваемая страница не существует.
            </Typography>
            <Stack direction={{xs: 'column', sm: 'row'}} spacing={2} justifyContent="center">
                <Link href="/courses" passHref>
                    <Button variant="contained" size="large">
                        Перейти к курсам
                    </Button>
                </Link>
                <Button variant="outlined" onClick={handleBack} startIcon={<ArrowBack/>}  size="large">
                    Вернуться назад
                </Button>
            </Stack>
        </Container>
    );
}
