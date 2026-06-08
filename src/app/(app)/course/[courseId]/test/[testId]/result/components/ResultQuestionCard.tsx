'use client';

import {Box, Card, CardContent, Chip, Divider, Stack, Typography} from "@mui/material";
import {keyframes, alpha} from "@mui/material/styles";
import {AutoAwesome, CheckCircle, Error} from "@mui/icons-material";
import type {QuestionResultDto} from "@/types/task.interface";
import {getTestAnswerColorByStatus} from "@/utils/colorsByVariable";
import AnswerBlock from "@/app/(app)/course/[courseId]/test/[testId]/result/components/AnswerBlock";

interface ResultQuestionCardProps {
    question: QuestionResultDto;
    index: number;
}

const aiPulse = keyframes`
    0% {
        transform: translateY(0);
        box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.12), 0 8px 24px rgba(59, 130, 246, 0.08);
        background-position: 0 50%;
    }
    50% {
        transform: translateY(-1px);
        box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.2), 0 12px 28px rgba(59, 130, 246, 0.14);
        background-position: 100% 50%;
    }
    100% {
        transform: translateY(0);
        box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.12), 0 8px 24px rgba(59, 130, 246, 0.08);
        background-position: 0 50%;
    }
`;

const ResultQuestionCard = ({question, index}: ResultQuestionCardProps) => {
    const isOpenQuestion = question.questionType === "OPEN";
    const answerColor = getTestAnswerColorByStatus(question.answerStatus);
    const hasFeedback = Boolean(question.feedback?.trim());

    return (
        <Card sx={{p: {xs: 1, md: 3}}}>
            <CardContent>
                <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" sx={{fontWeight: 600}}>
                            Вопрос {index + 1}
                        </Typography>
                        <Chip
                            label={`${question.earnedPoints}/${question.maxPoints}`}
                            color={answerColor}
                            size="small"
                            icon={question.answerStatus === "CURRENT" ? <CheckCircle/> : <Error/>}
                        />
                    </Stack>

                    <Divider sx={{my: 1}}/>

                    <Typography variant="body1" sx={{lineHeight: 1.6}}>
                        {question.questionTitle}
                    </Typography>

                    <Stack spacing={2}>
                        {!isOpenQuestion && (
                            <AnswerBlock
                                label="Правильный ответ:"
                                value={question.currentAnswer}
                                valueColor="success.main"
                                bgColor="success.50"
                            />
                        )}

                        {isOpenQuestion && question.openAnswerStatus === "AI_VERIFIED" && hasFeedback && (
                            <Box
                                sx={{
                                    position: 'relative',
                                    overflow: 'hidden',
                                    borderRadius: 2,
                                    p: 0.25,
                                    background: `linear-gradient(135deg, ${alpha('#38bdf8', 0.28)}, ${alpha('#8b5cf6', 0.24)}, ${alpha('#22c55e', 0.18)})`,
                                    backgroundSize: '200% 200%',
                                    animation: `${aiPulse} 5s ease-in-out infinite`,
                                    '&::after': {
                                        content: '""',
                                        position: 'absolute',
                                        inset: 0,
                                        background: `radial-gradient(circle at top left, ${alpha('#ffffff', 0.45)}, transparent 45%)`,
                                        pointerEvents: 'none',
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        position: 'relative',
                                        zIndex: 1,
                                        borderRadius: 1.75,
                                        p: 2,
                                        bgcolor: alpha('#0f172a', 0.03),
                                        backdropFilter: 'blur(8px)',
                                        border: '1px solid',
                                        borderColor: alpha('#38bdf8', 0.28),
                                    }}
                                >
                                    <Stack direction="row" alignItems="center" spacing={1} sx={{mb: 1}}>
                                        <Chip
                                            icon={<AutoAwesome/>}
                                            label={question.openAnswerStatusLabel}
                                            size="small"
                                            sx={{
                                                p: 1,
                                                fontWeight: 700,
                                                bgcolor: alpha('#035275', 0.4),
                                                border: '1px solid',
                                                borderColor: alpha('#38bdf8', 0.24),
                                                '& .MuiChip-icon': {
                                                    color: '#57b1ea',
                                                },
                                            }}
                                        />
                                    </Stack>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 700,
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {question.feedback}
                                    </Typography>
                                </Box>
                            </Box>
                        )}

                        {isOpenQuestion && question.openAnswerStatus === "TUTOR_VERIFIED" && hasFeedback && (
                            <AnswerBlock
                                label={question.openAnswerStatusLabel}
                                value={question.feedback}
                                valueColor="success.main"
                                bgColor="success.50"
                            />
                        )}

                        {isOpenQuestion && question.openAnswerStatus === "NOT_VERIFIED" && (
                            <AnswerBlock
                                value={question.openAnswerStatusLabel}
                                valueColor="success.main"
                                bgColor="success.50"
                            />
                        )}

                        <AnswerBlock
                            label="Ваш ответ:"
                            value={question.selectedAnswer?.trim() ? question.selectedAnswer : "Не отвечено"}
                            valueColor={answerColor}
                        />
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
};

export default ResultQuestionCard;
