'use client';

import {Box, Button, Typography} from "@mui/material";
import Image from "next/image";
import {useState} from "react";
import ModalCourse from "@/app/(app)/courses/components/modalCourse";

interface EmptyStateProps {
    canCreateCourse: boolean;
    refreshCourses: () => void;
}

export default function EmptyState({canCreateCourse, refreshCourses}: EmptyStateProps) {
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

            {canCreateCourse ? (
                <>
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
                </>
            ) : (
                <Typography variant="body1" color="textSecondary" align="center" mb={2}>
                    Вас пока не добавили в курс. Подробности уточните у преподавателя, который Вас пригласил
                </Typography>
            )}
        </Box>
    );
}
