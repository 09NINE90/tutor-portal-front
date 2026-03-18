'use client';

import {Checkbox, FormControlLabel, FormGroup, Skeleton} from "@mui/material";
import React from "react";

interface MultipleChoiceQuestionProps {
    questionId: number;
    answers: Array<{
        id: number;
        text: string;
    }>;
    selectedIds: number[];
    onChange: (questionId: number, answerId: number, checked: boolean) => void;
    disabled?: boolean;
}

const MultipleChoiceQuestion = ({
                                    questionId,
                                    answers,
                                    selectedIds,
                                    onChange,
                                    disabled = false
                                }: MultipleChoiceQuestionProps) => {

    const handleChange = (answerId: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
        onChange(questionId, answerId, event.target.checked);
    };

    return (
        <FormGroup>
            {answers.map((answer) => (
                <FormControlLabel
                    key={answer.id}
                    control={
                        <Checkbox
                            checked={selectedIds.includes(answer.id)}
                            onChange={handleChange(answer.id)}
                            disabled={disabled}
                        />
                    }
                    label={answer.text}
                    sx={{mb: 1}}
                />
            ))}
        </FormGroup>
    );
};

export default MultipleChoiceQuestion;