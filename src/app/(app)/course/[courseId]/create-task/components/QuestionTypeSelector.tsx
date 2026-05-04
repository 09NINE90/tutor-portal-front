import type {QuestionType, TestQuestion} from "@/types/task.interface";
import {Box, ListItemIcon, MenuItem, TextField} from "@mui/material";
import React from "react";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";

interface Props {
    question: TestQuestion;
    qIndex: number;
    onUpdate: (index: number, field: keyof TestQuestion, value: any) => void;
}

const QuestionTypeSelector = ({question, qIndex, onUpdate}: Props) => {

    const getQuestionIcon = (type: QuestionType) => {
        switch (type) {
            case 'SINGLE': return <RadioButtonCheckedIcon fontSize="small" />;
            case 'MULTIPLE': return <CheckBoxIcon fontSize="small" />;
            case 'OPEN': return <FormatAlignLeftIcon fontSize="small" />;
            default: return null;
        }
    };

    const getQuestionLabel = (type: QuestionType) => {
        switch (type) {
            case 'SINGLE': return 'Один правильный';
            case 'MULTIPLE': return 'Несколько правильных';
            case 'OPEN': return 'Открытый';
            default: return '';
        }
    };

    const handleTypeChange = (newType: QuestionType) => {
        onUpdate(qIndex, 'type', newType);
    };

    return (
        <TextField
            select
            label="Тип вопроса"
            value={question.type}
            onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
            sx={{ width: { xs: '100%', md: '80%' } }}
            slotProps={{
                select: {
                    displayEmpty: true,
                    renderValue: (selected) => {
                        if (!selected) return <em>Выберите тип</em>;

                        return (
                            <Box sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1
                            }}>
                                {getQuestionIcon(selected as QuestionType)}
                                <span>{getQuestionLabel(selected as QuestionType)}</span>
                            </Box>
                        );
                    }
                }
            }}
        >
            <MenuItem value="SINGLE">
                <ListItemIcon>{getQuestionIcon("SINGLE")}</ListItemIcon>
                {getQuestionLabel("SINGLE")}
            </MenuItem>
            <MenuItem value="MULTIPLE">
                <ListItemIcon>{getQuestionIcon("MULTIPLE")}</ListItemIcon>
                {getQuestionLabel("MULTIPLE")}
            </MenuItem>
            <MenuItem value="OPEN">
                <ListItemIcon>{getQuestionIcon("OPEN")}</ListItemIcon>
                {getQuestionLabel("OPEN")}
            </MenuItem>
        </TextField>
    );
}

export default QuestionTypeSelector;