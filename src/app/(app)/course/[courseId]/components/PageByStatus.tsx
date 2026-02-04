import type {EnrollmentStatus, ICourse} from "@/types/course.interface";
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Typography,
    Alert
} from "@mui/material";
import React, {useState} from "react";
import {courseApi} from "@/app/lib/apiClient";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";

interface PageByStatusProps {
    status: EnrollmentStatus;
    setCourseStatus: (status: EnrollmentStatus) => void;
    course: ICourse;
}

const PageByStatus = ({status, setCourseStatus, course}: PageByStatusProps) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const confirmInvite = async () => {
        try {
            setLoading(true);
            await courseApi.post(`/${course.id}/invite/confirm`)
            setCourseStatus('ACTIVE');
        } catch (e) {
            setError(normalizeApiError(e));
        } finally {
            setLoading(false);
        }
    };

    const renderContent = () => {
        switch (status) {
            case 'INVITED':
                return {
                    title: `Приглашение в курс:\n"${course.title}"`,
                    message: "Преподаватель пригласил вас в курс. Примите приглашение для доступа.",
                    action:
                        <Button onClick={confirmInvite} loading={loading} variant="contained" size="large">
                            Принять приглашение
                        </Button>,
                    severity: "info" as const
                };

            case 'DROPPED':
                return {
                    title: `Вы покинули курс:\n"${course.title}"`,
                    message: "Вы добровольно покинули курс. Запросите повторный доступ у преподавателя.",
                    action: <Button variant="outlined" size="large">Запросить доступ</Button>,
                    severity: "warning" as const
                };

            case 'BLOCKED':
                return {
                    title: `Доступ к курсу "${course.title}" заблокирован`,
                    message: "Доступ заблокирован преподавателем. Обратитесь за разъяснениями.",
                    action: null,
                    severity: "error" as const
                };

            case 'SUSPENDED':
                return {
                    title: `Курс "${course.title}" приостановлен`,
                    message: "Курс временно приостановлен. Ожидайте возобновления.",
                    action: null,
                    severity: "warning" as const
                };

            case 'NO_ACCESS':
                return {
                    title: `У Вас нет доступа к курсу "${course.title}"`,
                    message: "Вам не выдали доступ к курсу. Обратитесь к учителю.",
                    action: null,
                    severity: "error" as const
                };

            default:
                return {
                    title: "Неопределенный статус",
                    message: "Обратитесь к администратору.",
                    action: null,
                    severity: "info" as const
                };
        }
    };

    const content = renderContent();

    return (
        <Card
            elevation={0}
            sx={{
                maxWidth: 600,
                mx: "auto",
                mt: {xs: 8, md: 12},
                overflow: "visible",
            }}
        >
            {error && (
                <Alert severity="error">
                    {error.message}
                </Alert>
            )}
            <Alert
                severity={content.severity}
                sx={{
                    borderRadius: 0,
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    py: 4,
                    '& .MuiAlert-message': {
                        px: 2,
                    }
                }}
            >
                <Typography
                    variant="h4"
                    component="h1"
                    gutterBottom
                    sx={{fontWeight: 700, mb: 1, whiteSpace: 'pre-line',}}
                >
                    {content.title}
                </Typography>

                <Typography
                    variant="body1"
                    sx={{mb: 3, lineHeight: 1.6}}
                >
                    {content.message}
                </Typography>
            </Alert>

            {content.action && (
                <CardActions sx={{p: 3, justifyContent: "center"}}>
                    {content.action}
                </CardActions>
            )}
        </Card>
    );
};

export default PageByStatus;
