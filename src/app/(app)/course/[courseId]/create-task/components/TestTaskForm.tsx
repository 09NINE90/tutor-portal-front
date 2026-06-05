'use client';

import type { AnswerOption, QuestionType, TestQuestion } from "@/types/task.interface";
import {
    Alert, Box, Button, Chip, Divider, IconButton, InputAdornment, Stack, TextField, Tooltip, Typography
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import ScoreField from "@/components/utils/ScoreField";
import React, { useCallback } from "react";
import QuestionTypeSelector from "@/app/(app)/course/[courseId]/create-task/components/QuestionTypeSelector";
import AnswerOptionsList from "@/app/(app)/course/[courseId]/create-task/components/AnswerOptionsList";

interface Props {
    questions: TestQuestion[];
    onUpdate: (questions: TestQuestion[]) => void;
}

const TestTaskForm = ({ questions, onUpdate }: Props) => {

    const addTestQuestion = () => {
        const newQuestions = [...questions, {
            text: '',
            type: 'SINGLE' as QuestionType,
            exampleAnswerStructure: '',
            points: 1,
            answers: [{
                id: crypto.randomUUID(),
                text: 'Вариант 1',
                isCorrect: true
            }]
        }];
        onUpdate(newQuestions);
    };

    const updateTestQuestion = useCallback((index: number, field: keyof TestQuestion, value: any) => {
        const newQuestions = questions.map((q, i) =>
            i === index ? { ...q, [field]: value } : q
        );
        onUpdate(newQuestions);
    }, [questions, onUpdate]);


    const removeTestQuestion = useCallback((index: number) => {
        const newQuestions = questions.filter((_, i) => i !== index);
        onUpdate(newQuestions);
    }, [questions, onUpdate]);

    const handleUpdateAnswers = useCallback((questionIndex: number, newAnswers: any[]) => {
        const newQuestions = questions.map((q, i) =>
            i === questionIndex ? { ...q, answers: newAnswers } : q
        );
        onUpdate(newQuestions);
    }, [questions, onUpdate]);


    return (
        <>
            <Alert severity="info" variant="outlined">
                <Typography variant="body1" gutterBottom>
                    Тест проверяется автоматически. Максимальное количество баллов за тест равно сумме баллов вопросов.
                </Typography>
            </Alert>

            <Divider sx={{ color: 'text.secondary' }}>
                Вопросы теста ({questions.length})
            </Divider>

            {questions.map((question, qIndex) => (
                <Stack key={qIndex} spacing={2} sx={{ my: 2 }}>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography variant="h6">Вопрос {qIndex + 1}</Typography>
                        <IconButton
                            size="small"
                            onClick={() => removeTestQuestion(qIndex)}
                            disabled={questions.length <= 1}
                        >
                            <DeleteIcon sx={{
                                transition: 'all 0.2s',
                                color: 'text.secondary',
                                '&:hover': { transform: 'scale(1.2)', color: 'error.main' }
                            }} />
                        </IconButton>
                    </Stack>

                    <Stack direction="column" spacing={2}>
                        <TextField
                            label="Текст вопроса"
                            fullWidth
                            value={question.text}
                            onChange={(e) => updateTestQuestion(qIndex, 'text', e.target.value)}
                            required
                        />
                        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between">
                            <QuestionTypeSelector
                                question={question}
                                qIndex={qIndex}
                                onUpdate={updateTestQuestion}
                            />
                            <ScoreField
                                width={{ xs: '100%', md: 200 }}
                                size="medium"
                                value={question.points}
                                maxValue={10}
                                setValue={(v) => updateTestQuestion(qIndex, 'points', v)}
                            />
                        </Stack>
                    </Stack>

                    {question.type === 'OPEN' && (
                        <TextField
                            label="Ответ должен содержать"
                            value={question.exampleAnswerStructure}
                            onChange={(e) => updateTestQuestion(qIndex, 'exampleAnswerStructure', e.target.value)}
                            required
                        />
                    )}

                    {question.type !== 'OPEN' && question.answers && (
                        <AnswerOptionsList
                            answers={question.answers}
                            questionIndex={qIndex}
                            onUpdateAnswers={handleUpdateAnswers}
                        />
                    )}
                </Stack>
            ))}

            <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={addTestQuestion}
                disabled={questions.length >= 20}
                fullWidth
            >
                Добавить вопрос
            </Button>
        </>
    );
};

export default TestTaskForm;
