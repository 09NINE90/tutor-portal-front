'use client';

import {Box, Button, Typography} from "@mui/material";
import Image from "next/image";
import {useState} from "react";
import ModalCourse from "@/app/(app)/courses/components/modalCourse";

interface EmptyStateProps {
    refreshCourses: () => void;  // добавьте интерфейс
}

export default function EmptyState({refreshCourses}: EmptyStateProps) {
    const [open, setOpen] = useState(false);

    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '80vh',
        }}>
            <Box
                sx={{
                    width: {xs: 300, sm: 550, md: 700},
                    height: {xs: 200, sm: 350, md: 500},
                }}
            >
                <Image
                    src="/school.svg"
                    width={700}
                    height={500}
                    alt="school"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                    }}
                />
            </Box>

            <Typography variant="body1" color="textSecondary" align="center" mb={2}>
                У вас нет курсов, но вы можете их создать
            </Typography>

            <Button
                variant="contained"
                size="large"
                onClick={() => setOpen(true)}
            >
                Создать курс
            </Button>
            <ModalCourse
                open={open}
                setOpen={setOpen}
                refreshCourses={refreshCourses}
            />
        </Box>
    );
}
