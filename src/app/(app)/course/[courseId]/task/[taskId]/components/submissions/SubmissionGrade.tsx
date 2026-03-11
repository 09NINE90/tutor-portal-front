import {Box, Stack, Typography} from "@mui/material";
import {Grading} from "@mui/icons-material";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import type {TaskSubmission} from "@/types/task.interface";
import {getPointByValue, getPointByValueTextOnly} from "@/utils/textUtils";
import {useMemo} from "react";

interface Props {
    submission: TaskSubmission;
    maxScore?: number;
}

const SubmissionGrade = ({submission, maxScore}: Props) => {

    const gradeInfo = useMemo(() => {
        if (submission.grade === undefined || !maxScore) return null;

        const percent = (submission.grade / maxScore) * 100;
        let color: 'error' | 'success' | 'warning' = 'error';
        if (percent >= 50) color = 'warning';
        if (percent >= 80) color = 'success';

        return {percent, color, formatted: `${getPointByValue(submission.grade)} / ${maxScore}`};
    }, [submission.grade, maxScore]);

    if (!gradeInfo) return null;

    return (
        <Stack
            spacing={2}
            sx={{mb: 3}}
        >
            <Stack direction="row" alignItems="center" spacing={1}>
                <Grading color={gradeInfo.color} fontSize="large"/>
                <Typography variant="h4" color={gradeInfo.color}>
                    {gradeInfo.formatted}
                </Typography>
            </Stack>
            {submission.feedback && (
                <Box>
                    <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                        Комментарий преподавателя:
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.primary"
                        sx={{
                            whiteSpace: 'pre-wrap',
                            lineHeight: 1.6,
                            p: 1.5,
                            backgroundColor: 'background.paper',
                            borderRadius: 1,
                            border: '1px solid',
                            borderColor: 'divider'
                        }}
                    >
                        {submission.feedback}
                    </Typography>
                </Box>
            )}
        </Stack>
    );
}

export default SubmissionGrade;