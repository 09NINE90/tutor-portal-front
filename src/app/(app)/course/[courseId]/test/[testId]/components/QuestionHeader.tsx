'use client';

import {Chip, Stack, Skeleton, Typography} from "@mui/material";
import React from "react";
import {getPointByValue} from "@/utils/textUtils";

interface QuestionHeaderProps {
    index: number;
    points: number;
    hasAnswer: boolean;
}

const QuestionHeader = ({index, points, hasAnswer}: QuestionHeaderProps) => {
    return (
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={1}
        >
            <Typography variant="h6">
                Вопрос {index + 1}
            </Typography>
            <Stack direction="row" spacing={1}>
                <Chip
                    label={getPointByValue(points)}
                    color="primary"
                    size="small"
                />
                <Chip
                    label={!hasAnswer ? "Нет ответа" : "Ответ есть"}
                    color={!hasAnswer ? "warning" : "success"}
                    size="small"
                />
            </Stack>
        </Stack>
    );
};

export default QuestionHeader;