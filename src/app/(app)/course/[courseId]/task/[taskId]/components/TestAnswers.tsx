import type {QuestionResultDto, TaskPageData, TestResultRsDto} from "@/types/task.interface";
import {useState} from "react";
import {Box, Card, CardContent, Chip, Collapse, IconButton, Stack, Typography} from "@mui/material";
import {ExpandLess, ExpandMore} from "@mui/icons-material";
import SubmissionStudent from "@/app/(app)/course/[courseId]/task/[taskId]/components/submissions/SubmissionStudent";
import QuestionResult from "@/app/(app)/course/[courseId]/task/[taskId]/components/QuestionResult";
import {getPermissions} from "@/app/api/apiFactory";

const TestAnswers = ({taskData}: { taskData: TaskPageData }) => {

    const [expanded, setExpanded] = useState<Record<string, boolean>>({});

    const canGrade = () => {
        return getPermissions().includes('TASK_GRADE');
    };

    return (
        <>
            {taskData.usersTestResults.map((userTestResult: TestResultRsDto) => {
                const isExpanded = expanded[userTestResult.userId] || false;
                const percentage = userTestResult.percentage;
                const [questionResults, setQuestionResults] = useState<QuestionResultDto[]>(userTestResult.questionResults);
                const handleQuestionUpdated = (updated: QuestionResultDto) => {
                    setQuestionResults((prev) =>
                        prev.map((q) => (q.id === updated.id ? updated : q))
                    );
                };

                return (
                    <Card
                        key={userTestResult.userId}
                        elevation={0}
                        sx={{
                            position: 'relative',
                            '&:hover': {boxShadow: 4}
                        }}
                    >
                        <Box sx={{p: 2.5}}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="column" spacing={2} alignItems="start">
                                    <SubmissionStudent student={userTestResult.student}/>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Typography variant="body2" color="textSecondary">
                                            Результат:
                                        </Typography>
                                        <Chip
                                            label={`${userTestResult.totalScore}/${userTestResult.maxScore}`}
                                            color={percentage >= 70 ? 'success' : percentage >= 50 ? 'warning' : 'error'}
                                            size="small"
                                            sx={{fontWeight: 600}}
                                        />
                                        <Chip
                                            label={`${percentage}%`}
                                            size="small"
                                            variant="outlined"
                                            color="primary"
                                        />
                                    </Stack>
                                </Stack>

                                <IconButton
                                    onClick={() => setExpanded(prev => ({
                                        ...prev,
                                        [userTestResult.userId]: !isExpanded
                                    }))}
                                    size="small"
                                    sx={{color: 'text.secondary'}}
                                >
                                    {isExpanded ? <ExpandLess/> : <ExpandMore/>}
                                </IconButton>
                            </Stack>
                        </Box>

                        <Collapse
                            in={isExpanded}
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
                                <Stack spacing={2}>
                                    {questionResults.map((questionResult, index) => (
                                        <QuestionResult
                                            key={index}
                                            canGrade={canGrade()}
                                            question={questionResult}
                                            testId={taskData.task.testId || null}
                                            onQuestionUpdated={handleQuestionUpdated}
                                        />
                                    ))}
                                </Stack>
                            </CardContent>
                        </Collapse>
                    </Card>
                );
            })}
        </>
    );
}

export default TestAnswers;