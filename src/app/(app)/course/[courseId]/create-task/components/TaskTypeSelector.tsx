import type {TaskType} from "@/types/task.interface";
import {Chip, Stack, Typography} from "@mui/material";
import React from "react";

interface Props {
    taskType: TaskType;
    onChange: (taskType: TaskType) => void;
}

const TaskTypeSelector = ({taskType, onChange}: Props) => {

    const MyChip = ({label, type}: { label: string, type: TaskType }) => {
        return (
            <Chip
                label={label}
                variant={taskType === type ? 'filled' : 'outlined'}
                onClick={() => onChange(type)}
                color="primary"
            />
        );
    }

    return (
        <Stack direction="row" spacing={2} alignItems={"center"}>
            <Typography variant="h6" component="div">
                Выберите тип задания:
            </Typography>
            <MyChip
                label={"Обычное задание"}
                type={"ASSIGNMENT_TEXT"}
            />
            <MyChip
                label={"Тест"}
                type={"ASSIGNMENT_TEST"}
            />
            <MyChip
                label={"Объявление"}
                type={"ANNOUNCEMENT"}
            />
        </Stack>
    );
}

export default TaskTypeSelector;