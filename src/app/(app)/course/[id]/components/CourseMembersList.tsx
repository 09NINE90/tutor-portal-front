import {useEffect, useState} from "react";
import {coursesApi} from "@/app/lib/apiClient";
import type {ICourseMembers} from "@/types/course.interface";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import {Alert, Box, Button, Card, CardContent, Stack, Typography} from "@mui/material";
import MemberRow from "@/app/(app)/course/[id]/components/MemberRow";
import CourseMembersSkeleton from "@/app/(app)/course/[id]/components/CourseMembersSkeleton";

interface Props {
    courseId: string;
}

const CourseMembersList = ({courseId}: Props) => {

    const [error, setError] = useState<ApiError | null>(null);
    const [loading, setLoading] = useState(true);
    const [courseMembers, setCourseMembers] = useState<ICourseMembers[]>([]);

    const refreshCourseMembers = async () => {
        if (!courseId) return;

        try {
            setLoading(true);
            setError(null);
            const res = await coursesApi.get<ICourseMembers[]>(`/${courseId}/members`);
            setCourseMembers(res.data);
        } catch (err) {
            setError(normalizeApiError(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshCourseMembers();
    }, [courseId]);

    if (error) {
        return (
            <Card sx={{textAlign: 'center', py: 6}}>
                <Alert severity="error">
                    Не удалось загрузить участников курса
                </Alert>
            </Card>
        );
    }

    if (loading) {
        return (
            <CourseMembersSkeleton/>
        )
    }

    const totalCount = courseMembers.length;

    return (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            minHeight: {xs: 200, lg: 400}
        }}>
            <CardContent sx={{
                flex: 1,
                p: {xs: 3, md: 4},
                display: 'flex',
                flexDirection: 'column'
            }}>
                <Typography
                    variant="h6"
                    sx={{mb: 2, color: 'text.primary', flexShrink: 0}}
                >
                    Участники ({totalCount})
                </Typography>
                {courseMembers.length === 0 ? (
                    <Box sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 3
                    }}>
                        <Typography
                            color="text.secondary"
                            sx={{textAlign: 'center', py: 4}}
                        >
                            Участники ещё не добавлены
                        </Typography>
                        <Button
                            variant="contained"
                            fullWidth
                        >
                            Добавить
                        </Button>
                    </Box>
                ) : (
                    <Box sx={{
                        flex: 1,
                        gap: 2,
                        display: 'flex',
                        overflow: 'auto',
                        maxHeight: '100%',
                        flexDirection: 'column',
                    }}>
                        <Stack spacing={2}>
                            {courseMembers.map((member) => (
                                <MemberRow
                                    key={member.userId}
                                    member={member}
                                />
                            ))}
                        </Stack>
                        <Button
                            variant="contained"
                            fullWidth
                        >
                            Добавить
                        </Button>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
}


export default CourseMembersList;