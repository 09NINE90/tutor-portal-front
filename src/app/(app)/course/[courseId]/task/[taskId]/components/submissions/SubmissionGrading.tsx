import {Alert, Box, Button, Collapse, Stack, TextField, Typography} from "@mui/material";
import {getPointByValue} from "@/utils/textUtils";
import {Send} from "@mui/icons-material";
import type {TaskSubmission, TaskWithAccess} from "@/types/task.interface";
import {useState} from "react";
import CustomSlider from "@/components/utils/CustomSlider";
import {taskSubmissionApi} from "@/app/lib/apiClient";
import {normalizeApiError} from "@/utils/normalizeApiError";
import type {ApiError} from "@/types/apiError.interface";
import toast from "react-hot-toast";

interface Props {
    taskData: TaskWithAccess;
    submission: TaskSubmission;
    setEditingId: (id: string | null) => void;
}

interface GradeSubmissionProps {
    grade: number;
    feedback?: string;
}

interface GradedSubmissionProps {
    grade: number;
    feedback?: string;
    status: 'SUBMITTED' | 'GRADED' | 'RETURNED' | 'LATE';
    statusLabel: string;
    gradedAt: Date;
}

const SubmissionGrading = ({
                               taskData,
                               submission,
                               setEditingId
                           }: Props) => {

    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<ApiError | null>(null);
    const [gradeValue, setGradeValue] = useState<number>(0);
    const [feedbackValue, setFeedbackValue] = useState<string>('');

    const handleGradeSubmit = async () => {
        try {
            setLoading(true);

            const request: GradeSubmissionProps = {
                grade: gradeValue,
                feedback: feedbackValue.trim(),
            }
            const res = await taskSubmissionApi.post<GradedSubmissionProps>(
                `/${submission.id}/grade`, request
            );
            submission.grade = res.data.grade;
            submission.feedback = res.data.feedback;
            submission.status = res.data.status;
            submission.statusLabel = res.data.statusLabel;
            submission.gradedAt = res.data.gradedAt;
            setEditingId(null);
            setGradeValue(0);
            setFeedbackValue('');
            toast.success(`Оценено!`)
        } catch (e) {
            setError(normalizeApiError(e))
        } finally {
            setLoading(false);
        }

    };

    return (
        <Collapse in={true} timeout="auto">
            <Box sx={{mt: 3, p: 3, backgroundColor: 'warning.50', borderRadius: 2}}>
                <Typography variant="h6" gutterBottom>Оценить сдачу</Typography>
                <Stack spacing={2}>
                    <Box>
                        <Typography variant="subtitle2" gutterBottom>
                            Оценка (макс. {taskData.task.maxScore})
                        </Typography>
                        <CustomSlider
                            value={gradeValue}
                            setValue={setGradeValue}
                            label={getPointByValue(gradeValue)}
                            maxValue={taskData.task.maxScore}
                        />
                        <Typography variant="caption" color="text.secondary"
                                    sx={{ml: 1}}>
                            {gradeValue} / {taskData.task.maxScore} баллов
                        </Typography>
                    </Box>
                    <TextField
                        multiline
                        rows={3}
                        label="Комментарий (опционально)"
                        value={feedbackValue}
                        onChange={(e) => setFeedbackValue(e.target.value)}
                        placeholder="Идеи по улучшению ответа..."
                        fullWidth
                    />
                    {error && (
                        <Alert severity="error">
                            {error.message}
                        </Alert>
                    )}

                    <Stack direction={{xs: "column", md: "row"}} spacing={1} justifyContent="flex-end">
                        <Button variant="outlined"
                                onClick={() => setEditingId(null)}
                                loading={loading}
                                disabled={loading}
                        >
                            Отмена
                        </Button>
                        <Button variant="contained"
                                startIcon={<Send/>}
                                onClick={handleGradeSubmit}
                                loading={loading}
                                disabled={gradeValue === 0 || loading}
                        >
                            Подтвердить оценку
                        </Button>
                    </Stack>
                </Stack>
            </Box>
        </Collapse>
    );
}

export default SubmissionGrading;