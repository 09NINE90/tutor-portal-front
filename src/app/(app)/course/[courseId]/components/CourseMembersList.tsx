import {useEffect, useState} from "react";
import {coursesApi} from "@/app/api/apiClient";
import type {ICourseMembers} from "@/types/course.interface";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import {Alert, Box, Button, Card, CardContent, Stack, Typography} from "@mui/material";
import MemberRow from "@/app/(app)/course/[courseId]/components/MemberRow";
import CourseMembersSkeleton from "@/app/(app)/course/[courseId]/components/skeletons/CourseMembersSkeleton";
import AddUserModal from "@/app/(app)/course/[courseId]/components/modals/AddUserModal";

interface Props {
    courseId: string;
    canInviteUser: boolean;
}

const CourseMembersList = ({courseId, canInviteUser}: Props) => {

    const [open, setOpen] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);
    const [loading, setLoading] = useState(true);
    const [courseMembers, setCourseMembers] = useState<ICourseMembers[]>([]);

    const handleAddUserModal = () => {
        setOpen(true);
    }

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
            <Card
                elevation={0}
                sx={{textAlign: 'center', py: 6}}
            >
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

    const sortedMembers =
        courseMembers.sort((a, b) => {
            if (a.isMe) return -1;
            if (b.isMe) return 1;
            return 0;
        })

    return (
        <Card
            elevation={0}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                minHeight: {xs: 200, lg: 400}
            }}
        >
            <CardContent sx={{
                flex: 1,
                p: {xs: 3, md: 4},
                display: 'flex',
                flexDirection: 'column'
            }}>
                {courseMembers.length !== 0 && (
                    <Typography
                        variant="h6"
                        sx={{mb: 2, color: 'text.primary', flexShrink: 0}}
                    >
                        Участники ({totalCount})
                    </Typography>
                )}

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
                        {canInviteUser && (
                            <Button
                                onClick={handleAddUserModal}
                                variant="contained"
                                fullWidth
                            >
                                Добавить
                            </Button>
                        )}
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
                        {canInviteUser && (
                            <Button
                                onClick={handleAddUserModal}
                                variant="contained"
                                fullWidth
                            >
                                Добавить
                            </Button>
                        )}
                        <Stack spacing={2}>
                            {sortedMembers.map((member) => (
                                <MemberRow
                                    key={member.userId}
                                    member={member}
                                />
                            ))}
                        </Stack>
                    </Box>
                )}
            </CardContent>
            <AddUserModal
                open={open}
                setOpen={setOpen}
                courseId={courseId}
                onSuccess={refreshCourseMembers}
            />
        </Card>
    );
}


export default CourseMembersList;