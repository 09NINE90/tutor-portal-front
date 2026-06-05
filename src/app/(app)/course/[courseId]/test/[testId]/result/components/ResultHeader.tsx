'use client';

import {Alert, Card, Typography} from "@mui/material";
import type {AlertColor} from "@mui/material/Alert";
import type {TestResultRsDto} from "@/types/task.interface";

interface ResultHeaderProps {
    result: TestResultRsDto;
}

const ResultHeader = ({result}: ResultHeaderProps) => {
    const percentageColor: AlertColor = result.percentage >= 80
        ? "success"
        : result.percentage >= 50
            ? "warning"
            : "error";

    return (
        <Card sx={{p: 4, mb: 4}}>
            <Typography variant="h4" gutterBottom component="h1" sx={{flex: 1}}>
                Результаты теста
            </Typography>

            <Alert severity={percentageColor} sx={{mb: 0}}>
                <Typography variant="body1">
                    Вы набрали {result.totalScore} из {result.maxScore} баллов ({Math.round(result.percentage)}%)
                </Typography>
            </Alert>
        </Card>
    );
};

export default ResultHeader;
