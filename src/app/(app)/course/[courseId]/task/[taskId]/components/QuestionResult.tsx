import {Box, Button, Card, Chip, Stack, Typography} from "@mui/material";
import {CheckCircle, Error} from "@mui/icons-material";
import type {QuestionResultDto} from "@/types/task.interface";
import {useState} from "react";
import ScoreField from "@/components/utils/ScoreField";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {tasksApi} from "@/app/api/apiClient";
import toast from "react-hot-toast";
import {getTestAnswerColorByStatus} from "@/utils/colorsByVariable";

interface QuestionResultProps {
    testId: number | null;
    canGrade: boolean
    question: QuestionResultDto;
    onQuestionUpdated: (updated: QuestionResultDto) => void;
}


const QuestionResult = ({testId, canGrade, question, onQuestionUpdated}: QuestionResultProps) => {
    const isCorrect = question.answerStatus === "CURRENT";

    const answerStatus = question.answerStatus;
    const showSelected = question.selectedAnswer && question.selectedAnswer.trim() !== '';
    const isGradable = canGrade &&
        question.questionType === "OPEN" &&
        question.userAnswerId !== null &&
        answerStatus === "UNKNOWN";
    const isOpenQuestion = question.questionType === "OPEN";

    const [grade, setGrade] = useState<number>(0);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleGrading = async () => {
        if (grade < 0 || grade > question.maxPoints) return;

        setIsLoading(true);
        try {
            const answerId = question.userAnswerId;
            await tasksApi.post(`/tests/${testId}/answer/${answerId}/grade/${grade}`)

            const updated: QuestionResultDto = {
                ...question,
                earnedPoints: grade,
                answerStatus: grade === 0 ? 'INCORRECT' : grade === question.maxPoints ? 'CURRENT' : 'PARTIAL'
            };

            onQuestionUpdated(updated);

            setGrade(0);
        } catch (e) {
            const error = normalizeApiError(e);
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    const isDisableGrading = isLoading || grade > question.maxPoints;

    return (
        <Box sx={{
            p: 2,
            borderRadius: 1,
            border: '1px solid',
            borderColor: `${getTestAnswerColorByStatus(question.answerStatus)}.main`,
        }}>
            <Stack direction="row" justifyContent="space-between" alignItems="start" mb={1}>
                <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                    {question.questionTitle}
                </Typography>
                <Chip
                    label={`${question.earnedPoints}/${question.maxPoints}`}
                    color={getTestAnswerColorByStatus(question.answerStatus)}
                    size="small"
                    icon={isCorrect ? <CheckCircle/> : <Error/>}
                />
            </Stack>

            <Stack spacing={0.5}>
                {!isOpenQuestion && (
                    <>
                        <Typography variant="body2" color="text.secondary" fontSize="0.875rem">
                            Правильный ответ:
                        </Typography>
                        <Card
                            variant="outlined"
                            sx={{p: 2}}
                        >
                            <Typography variant="body2" color="success.main">
                                {question.currentAnswer}
                            </Typography>
                        </Card>
                    </>
                )}
                {showSelected && (
                    <>
                        <Typography variant="body2" color="text.secondary" fontSize="0.875rem" mt={1}>
                            Ответ студента:
                        </Typography>
                        <Card
                            variant="outlined"
                            sx={{p: 2}}
                        >
                            <Typography
                                variant="body2"
                                color={getTestAnswerColorByStatus(question.answerStatus)}
                            >
                                {question.selectedAnswer || 'Не отвечено'}
                            </Typography>
                        </Card>
                    </>
                )}
            </Stack>
            {isGradable && (
                <Stack direction={{xs: 'column', md: 'row'}} spacing={2} alignItems="center" mt={2}>
                    <Typography variant="body2" color="text.secondary" fontSize="0.875rem" mt={1}>
                        Открытый вопрос: требуется ручная проверка ответа
                    </Typography>
                    <ScoreField
                        value={grade}
                        maxValue={question.maxPoints}
                        setValue={setGrade}
                        width={{xs: '100%', md: 150}}
                    />
                    <Button
                        size="small"
                        variant="contained"
                        onClick={handleGrading}
                        sx={{width: {xs: '100%', md: 'auto'}}}
                        loading={isLoading}
                        disabled={isDisableGrading}
                    >
                        Оценить
                    </Button>
                </Stack>
            )}
        </Box>
    );
};

export default QuestionResult;
