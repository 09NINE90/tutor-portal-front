import type {TaskDto} from "@/types/task.interface";
import {isTask} from "@/utils/taskUtils";
import {Typography} from "@mui/material";
import React from "react";

const MaxScoreText = ({task}: { task: TaskDto }) => {

    if (!task) return null;

    if (task.requiresGrading || task.maxScore) {
        return (
            <Typography variant="body1" color="textPrimary">
                Максимальный балл: {task.maxScore}
            </Typography>
        )
    }

    if (isTask(task) && !task.requiresGrading) {
        return (
            <Typography variant="body1" color="textPrimary">
                Задание без оценки
            </Typography>
        )
    }

}

export default MaxScoreText;