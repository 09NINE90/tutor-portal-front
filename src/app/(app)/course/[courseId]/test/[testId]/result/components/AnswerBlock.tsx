'use client';

import {Card, Stack, Typography} from "@mui/material";
import type {ReactNode} from "react";

interface AnswerBlockProps {
    label?: string;
    value: ReactNode;
    valueColor?: string;
    bgColor?: string;
}

const AnswerBlock = ({label, value, valueColor, bgColor}: AnswerBlockProps) => {
    return (
        <Stack direction="column" spacing={1}>
            {label && (
                <Typography variant="body2">
                    {label}
                </Typography>
            )}
            <Card
                variant="outlined"
                sx={{p: 2, bgcolor: bgColor}}
            >
                <Typography
                    variant="body2"
                    color={valueColor}
                    sx={{fontWeight: 700}}
                >
                    {value}
                </Typography>
            </Card>
        </Stack>
    );
};

export default AnswerBlock;
