import {Box, Card, Chip, Stack, Typography} from "@mui/material";
import {CheckCircle, Error} from "@mui/icons-material";
import type {QuestionResultDto} from "@/types/task.interface";

interface QuestionResultProps {
    question: QuestionResultDto;
}

const QuestionResult = ({question}: QuestionResultProps) => {
    const isCorrect = question.isCorrect;

    const showSelected = question.selectedAnswer && question.selectedAnswer.trim() !== '';

    return (
        <Box sx={{
            p: 2,
            borderRadius: 1,
            border: '1px solid',
            borderColor: isCorrect ? 'success.light' : 'error.light',
            backgroundColor: isCorrect ? 'success.50' : 'error.50'
        }}>
            <Stack direction="row" justifyContent="space-between" alignItems="start" mb={1}>
                <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                    {question.questionTitle}
                </Typography>
                <Chip
                    label={`${question.earnedPoints}/${question.maxPoints}`}
                    color={isCorrect ? 'success' : 'error'}
                    size="small"
                    icon={isCorrect ? <CheckCircle/> : <Error/>}
                />
            </Stack>

            <Stack spacing={0.5}>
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
                                color={isCorrect ? 'success.main' : 'error.main'}
                            >
                                {question.selectedAnswer || 'Не отвечено'}
                            </Typography>
                        </Card>
                    </>
                )}
            </Stack>
        </Box>
    );
};

export default QuestionResult;
