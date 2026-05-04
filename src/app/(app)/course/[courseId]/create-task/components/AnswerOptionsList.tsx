import {
    Box,
    Button,
    Chip,
    Divider,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";
import type {AnswerOption} from "@/types/task.interface";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import React, {useCallback} from "react";

interface Props {
    answers: AnswerOption[];
    questionIndex: number;
    onUpdateAnswers: (questionIndex: number, newAnswers: AnswerOption[]) => void;
    disabled?: boolean;
}

const AnswerOptionsList = ({
                               answers,
                               questionIndex,
                               onUpdateAnswers,
                               disabled = false
                           }: Props) => {

    const handleAnswerChange = useCallback((answerIndex: number, field: keyof AnswerOption, value: string | boolean) => {
        const newAnswers = [...answers];
        newAnswers[answerIndex] = { ...newAnswers[answerIndex], [field]: value };
        onUpdateAnswers(questionIndex, newAnswers);
    }, [answers, questionIndex, onUpdateAnswers]);

    const handleRemoveAnswer = useCallback((answerIndex: number) => {
        if (answers.length > 1) {
            const newAnswers = answers.filter((_, i) => i !== answerIndex);
            onUpdateAnswers(questionIndex, newAnswers);
        }
    }, [answers, questionIndex, onUpdateAnswers]);

    const handleAddAnswer = useCallback(() => {
        const newAnswers = [...answers, {
            id: crypto.randomUUID(),
            text: `Вариант ${answers.length + 1}`,
            isCorrect: false
        }];
        onUpdateAnswers(questionIndex, newAnswers);
    }, [answers, questionIndex, onUpdateAnswers]);

    const handleClearAnswer = useCallback((answerIndex: number) => {
        const newAnswers = [...answers];
        newAnswers[answerIndex] = { ...newAnswers[answerIndex], text: '' };
        onUpdateAnswers(questionIndex, newAnswers);
    }, [answers, questionIndex, onUpdateAnswers]);

    const toggleCorrect = useCallback((answerIndex: number) => {
        const newAnswers = [...answers];
        newAnswers[answerIndex] = {
            ...newAnswers[answerIndex],
            isCorrect: !newAnswers[answerIndex].isCorrect
        };
        onUpdateAnswers(questionIndex, newAnswers);
    }, [answers, questionIndex, onUpdateAnswers]);

    return (
        <Box sx={{mt: 2}}>
            <Typography variant="subtitle2" color="textSecondary">
                Варианты ответов ({answers.length}):
            </Typography>
            {answers.map((answer: AnswerOption, aIndex: number) => (
                <Stack key={answer.id} direction="row" spacing={1} alignItems="center" sx={{my: 2}}>
                    <TextField
                        value={answer.text}
                        onChange={(e) => handleAnswerChange(aIndex, 'text', e.target.value)}
                        sx={{flex: 1}}
                        slotProps={{
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <Tooltip title="Очистить поле">
                                            <IconButton
                                                onClick={() => handleClearAnswer(aIndex)}
                                                edge="end"
                                            >
                                                <CloseIcon fontSize="small"/>
                                            </IconButton>
                                        </Tooltip>
                                    </InputAdornment>
                                )
                            }
                        }}
                    />
                    <Chip
                        label={answer.isCorrect ? 'Правильный' : 'Неправильный'}
                        color={answer.isCorrect ? 'success' : 'error'}
                        onClick={() => toggleCorrect(aIndex)}
                        sx={{
                            cursor: disabled ? 'default' : 'pointer',
                            width: 130,
                            opacity: disabled ? 0.7 : 1
                        }}
                        disabled={disabled}
                    />
                    <IconButton size="small" onClick={() => handleRemoveAnswer(aIndex)}>
                        <DeleteIcon fontSize="small"/>
                    </IconButton>
                </Stack>
            ))}
            <Button
                size="small"
                startIcon={<AddIcon/>}
                onClick={handleAddAnswer}
            >
                Добавить вариант
            </Button>
            <Divider sx={{mt: 2}}></Divider>
        </Box>
    );
}

export default AnswerOptionsList;