import type {TaskSubmission, TaskWithAccess} from "@/types/task.interface";
import {
    Box, Button,
    Card,
    CardContent,
    Chip,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography
} from "@mui/material";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import {AccessTime, ExpandLess, ExpandMore, Grading} from "@mui/icons-material";
import {useCallback, useState} from "react";
import FileButton from "@/components/utils/FileButton";
import SubmissionGrade from "@/app/(app)/course/[courseId]/task/[taskId]/components/submissions/SubmissionGrade";
import SubmissionGrading from "@/app/(app)/course/[courseId]/task/[taskId]/components/submissions/SubmissionGrading";
import SubmissionStudent from "@/app/(app)/course/[courseId]/task/[taskId]/components/submissions/SubmissionStudent";

const Submissions = ({taskData}: { taskData: TaskWithAccess }) => {

    const isGradable = taskData.task.requiresGrading;
    const [expanded, setExpanded] = useState<Record<string, boolean>>({});
    const [editingId, setEditingId] = useState<string | null>(null);

    const canGradeTask = useCallback(() => {
        return taskData.permissions.includes('TASK_GRADE');
    }, [taskData.permissions]);

    const canGradeSubmission = (submission: TaskSubmission) =>
        canGradeTask() && submission.status !== 'GRADED' && isGradable;

    const isEditingSubmission = (submission: TaskSubmission) =>
        editingId === submission.id;


    return (
        <>
            {taskData.submissions.map((submission: TaskSubmission) => {
                const isExpanded = expanded[submission.id] || false;
                const isGraded = submission.status === 'GRADED';
                const canGrade = canGradeSubmission(submission);
                const isEditing = isEditingSubmission(submission);

                return (
                    <Card
                        key={submission.id}
                        elevation={0}
                        sx={{
                            position: 'relative',
                            '&:hover': {boxShadow: 4}
                        }}
                    >
                        <Box sx={{
                            p: 2.5,
                        }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="column" spacing={2} alignItems="start">
                                    {canGradeTask() && (
                                        <SubmissionStudent student={submission.student}/>
                                    )}
                                    <Chip
                                        label={submission.statusLabel}
                                        color={submission.status === 'GRADED' ? 'success' :
                                            submission.status === 'LATE' ? 'error' :
                                                submission.status === 'RETURNED' ? 'warning' : 'info'
                                        }
                                        size="small"
                                        variant="filled"
                                        sx={{fontWeight: 600, minWidth: 100}}
                                    />
                                </Stack>

                                <IconButton
                                    onClick={() => setExpanded(prev => ({...prev, [submission.id]: !isExpanded}))}
                                    size="small"
                                    sx={{color: 'text.secondary'}}
                                >
                                    {isExpanded ? <ExpandLess/> : <ExpandMore/>}
                                </IconButton>
                            </Stack>
                        </Box>

                        <Collapse in={isExpanded}
                                  timeout={{enter: 400, exit: 300}}
                                  sx={{
                                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                      '& .MuiCollapse-wrapper': {
                                          overflow: 'hidden',
                                      }
                                  }}
                                  unmountOnExit
                        >
                            <CardContent sx={{p: {xs: 2, md: 3}, pt: 0}}>
                                {submission.textAnswer && (
                                    <Box sx={{mb: 3}}>
                                        <Typography variant="subtitle2" color="text.primary" gutterBottom>
                                            Ответ
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.primary"
                                            sx={{
                                                whiteSpace: 'pre-wrap',
                                                wordWrap: 'break-word',
                                                lineHeight: 1.6,
                                                p: 1.5,
                                                backgroundColor: 'background.paper',
                                                borderRadius: 1,
                                                border: '1px solid',
                                                borderColor: 'divider'
                                            }}
                                        >
                                            {submission.textAnswer}
                                        </Typography>
                                    </Box>
                                )}

                                {isGraded && (
                                    <SubmissionGrade
                                        submission={submission}
                                        maxScore={taskData.task.maxScore}
                                    />
                                )}

                                {submission.files && submission.files.length > 0 && (
                                    <Box sx={{mb: 2}}>
                                        <Typography variant="subtitle2" color="text.primary" gutterBottom
                                                    fontWeight={500}>
                                            Прикрепленные файлы ({submission.files.length})
                                        </Typography>
                                        <Stack direction={{xs: 'column', sm: 'row'}} spacing={1} flexWrap="wrap">
                                            {submission.files.map((file) => (
                                                <FileButton
                                                    key={file.id}
                                                    file={file}
                                                />
                                            ))}
                                        </Stack>
                                    </Box>
                                )}

                                <Divider sx={{my: 2}}/>
                                <Stack direction='row'
                                       spacing={1}
                                       sx={{
                                           alignItems: 'center',
                                           flexWrap: 'wrap',
                                           justifyContent: 'space-between'
                                       }}>
                                    <Stack direction={{xs: "column", md: "row"}} spacing={1}>
                                        <Chip
                                            icon={<AccessTime/>}
                                            label={`Отправлено: ${toLocaleDateTime(submission.submittedAt)}`}
                                            size="small"
                                            variant="outlined"
                                            color="primary"
                                        />
                                        {isGraded && (
                                            <Chip
                                                icon={<Grading/>}
                                                label={`Оценено: ${toLocaleDateTime(submission.gradedAt)}`}
                                                size="small"
                                                variant="outlined"
                                                color="primary"
                                            />
                                        )}
                                    </Stack>

                                    {canGrade && !isEditing && (
                                        <Button
                                            variant="contained"
                                            onClick={() => setEditingId(submission.id)}
                                            sx={{
                                                px: {xs: 3, md: 5}
                                            }}
                                        >
                                            Оценить
                                        </Button>
                                    )}
                                </Stack>
                                {canGrade && isEditing && (
                                    <SubmissionGrading
                                        taskData={taskData}
                                        submission={submission}
                                        setEditingId={setEditingId}
                                    />
                                )}
                            </CardContent>
                        </Collapse>
                    </Card>
                )
            })}
        </>
    )

};

export default Submissions;
