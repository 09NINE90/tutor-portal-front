'use client'

import {useParams, useRouter} from "next/navigation";
import useTestPassing from "@/app/(app)/course/[courseId]/test/[testId]/hooks/useTestPassing";
import PageContainer from "@/components/PageContainer";
import {
    Alert, Box, Button, Card, CardContent, Divider,
    Stack, Typography
} from "@mui/material";
import TestSkeleton from "@/app/(app)/course/[courseId]/test/[testId]/skeleton/TestSkeleton";
import SingleChoiceQuestion from "@/app/(app)/course/[courseId]/test/[testId]/components/SingleChoiceQuestion";
import MultipleChoiceQuestion from "@/app/(app)/course/[courseId]/test/[testId]/components/MultipleChoiceQuestion";
import OpenQuestion from "@/app/(app)/course/[courseId]/test/[testId]/components/OpenQuestion";
import QuestionHeader from "@/app/(app)/course/[courseId]/test/[testId]/components/QuestionHeader";

const TestPassingPage = () => {
    const params = useParams();
    const courseId = params.courseId as string;
    const testId = Number(params.testId);

    const {
        test,
        answers,
        isLoading,
        isSubmitting,
        error,
        unansweredCount,
        totalQuestions,
        maxScore,
        handleSingleAnswer,
        handleMultipleAnswer,
        handleOpenAnswer,
        isQuestionAnswered,
        resetAnswers,
        handleSubmit,
        handleExit,
        handleBack,
        reloadTest
    } = useTestPassing(courseId, testId);

    if (isLoading) {
        return (
            <PageContainer>
                <TestSkeleton/>
            </PageContainer>
        );
    }

    if (error || !test) {
        return (
            <PageContainer>
                <Box sx={{maxWidth: 900, mx: 'auto'}}>
                    <Card sx={{p: 4,}}>
                        <Alert
                            severity="error"
                            action={
                                <Button color="inherit" size="small" onClick={reloadTest}>
                                    Повторить
                                </Button>
                            }
                        >
                            {error?.message || 'Тест не найден'}
                        </Alert>
                    </Card>
                </Box>
            </PageContainer>
        );
    }

    return (
        <PageContainer>
            <Box sx={{maxWidth: 900, mx: 'auto', px: {xs: 2, md: 4}}}>
                {/* Шапка */}
                <Card sx={{p: 4, mb: 3}}>
                    <Stack direction="row" alignItems="center" spacing={2}
                           sx={{mb: 3, justifyContent: "space-between"}}>
                        <Typography variant="h4" component="h1" sx={{flex: 1}}>
                            {test.title}
                        </Typography>
                        <Button
                            onClick={resetAnswers}
                            disabled={isSubmitting}
                        >
                            Сбросить
                        </Button>
                    </Stack>

                    <Alert severity="info" sx={{mb: 3}}>
                        <Typography variant="body1">
                            Всего вопросов: {totalQuestions}
                        </Typography>
                        <Typography variant="body1">
                            Максимальный балл: {maxScore}
                        </Typography>
                        <Typography variant="body1">
                            Осталось ответить: {unansweredCount}
                        </Typography>
                    </Alert>
                </Card>

                {/* Вопросы */}
                <Stack spacing={3}>
                    {test.questions.map((question, index) => (
                        <Card key={question.id} sx={{p: {xs: 1, md: 3}}}>
                            <CardContent>
                                <Stack spacing={2}>
                                    {/* Заголовок вопроса */}
                                    <QuestionHeader
                                        index={index}
                                        points={question.points}
                                        hasAnswer={isQuestionAnswered(question.id)}
                                    />

                                    <Typography variant="body1" sx={{mb: 2}}>
                                        {question.text}
                                    </Typography>

                                    <Divider></Divider>

                                    {/* Варианты ответов */}
                                    <Box sx={{mt: 2}}>
                                        {question.type === 'SINGLE' && (
                                            <SingleChoiceQuestion
                                                questionId={question.id}
                                                answers={question.answers}
                                                value={answers[question.id]?.answerIds?.[0] || ''}
                                                onChange={handleSingleAnswer}
                                                disabled={isSubmitting}
                                            />
                                        )}

                                        {question.type === 'MULTIPLE' && (
                                            <MultipleChoiceQuestion
                                                questionId={question.id}
                                                answers={question.answers}
                                                selectedIds={answers[question.id]?.answerIds || []}
                                                onChange={handleMultipleAnswer}
                                                disabled={isSubmitting}
                                            />
                                        )}

                                        {question.type === 'OPEN' && (
                                            <OpenQuestion
                                                questionId={question.id}
                                                value={answers[question.id]?.answerText || ''}
                                                onChange={handleOpenAnswer}
                                                disabled={isSubmitting}
                                            />
                                        )}
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    ))}
                </Stack>

                <Stack
                    direction={{xs: 'column', sm: 'row'}}
                    spacing={2}
                    justifyContent="flex-end"
                    sx={{mt: 4, mb: 4}}
                >
                    <Button
                        variant="outlined"
                        onClick={handleExit}
                        disabled={isSubmitting}
                    >
                        Отмена
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={isSubmitting || unansweredCount > 0}
                        size="large"
                    >
                        {isSubmitting ? 'Отправка...' : 'Сдать тест'}
                    </Button>
                </Stack>
            </Box>
        </PageContainer>
    );

}

export default TestPassingPage;