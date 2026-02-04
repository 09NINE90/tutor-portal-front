import type {TaskDto} from "@/types/task.interface";
import {Typography} from "@mui/material";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import React from "react";
import {isTask} from "@/utils/taskUtils";

const DueAtText = ({task}: {task: TaskDto}) => {

    if (!task) return null;

    if (task.dueAt) {
        return (
            <Typography variant="body1" color="textPrimary">
                Сдать до: {toLocaleDateTime(task.dueAt)}
            </Typography>
        )
    }

    if (!task.dueAt && isTask(task)) {
        return (
            <Typography variant="body1" color="textPrimary">
                Без дедлайна
            </Typography>
        )
    }
}

export default DueAtText;