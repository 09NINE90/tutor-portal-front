'use client';

import {Skeleton, TextField} from "@mui/material";
import React from "react";

interface OpenQuestionProps {
    questionId: number;
    value: string;
    onChange: (questionId: number, text: string) => void;
    disabled?: boolean;
    placeholder?: string;
    rows?: number;
}

const OpenQuestion = ({
                          questionId,
                          value,
                          onChange,
                          disabled = false,
                          placeholder = "Введите ваш ответ...",
                          rows = 4
                      }: OpenQuestionProps) => {

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onChange(questionId, event.target.value);
    };

    return (
        <TextField
            fullWidth
            multiline
            rows={rows}
            placeholder={placeholder}
            value={value}
            onChange={handleChange}
            variant="outlined"
            disabled={disabled}
        />
    );
};

export default OpenQuestion;