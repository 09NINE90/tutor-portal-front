'use client';

import {
    TextField, Stack, FormControlLabel, Switch, Typography,
} from '@mui/material';
import {ru} from 'date-fns/locale';
import {parseISO, format} from 'date-fns';
import {TASK_DESC_LIMIT, TASK_TITLE_LIMIT} from '@/constants';
import ScoreField from '@/components/utils/ScoreField';
import type {CreateTaskRqDto, TaskType} from "@/types/task.interface";
import {DateTimePicker} from '@mui/x-date-pickers/DateTimePicker';
import {AdapterDateFns} from '@mui/x-date-pickers/AdapterDateFns';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import React from "react";

interface Props {
    form: CreateTaskRqDto;
    taskType: TaskType;
    onChange: (updates: Partial<CreateTaskRqDto>) => void;
    disabled?: boolean;
}

const BasicTaskForm = ({form, taskType, onChange, disabled}: Props) => {
    const isAssignment = taskType !== 'ANNOUNCEMENT';
    const isTestAssignment = taskType === 'ASSIGNMENT_TEST';

    return (
        <Stack spacing={2}>
            <TextField
                label={
                    form.title.length > 0
                        ? `Заголовок (${form.title.length}/${TASK_TITLE_LIMIT})`
                        : `Заголовок (${TASK_TITLE_LIMIT} символов)`
                }
                fullWidth
                required
                value={form.title}
                disabled={disabled}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= TASK_TITLE_LIMIT) {
                        onChange({title: value});
                    }
                }}
            />

            {/* Текст задания */}
            <TextField
                label={
                    form.content.length > 0
                        ? `Текст задания (${form.content.length}/${TASK_DESC_LIMIT})`
                        : `Текст задания (${TASK_DESC_LIMIT} символов)`
                }
                multiline
                rows={3}
                fullWidth
                required
                value={form.content}
                disabled={disabled}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= TASK_DESC_LIMIT) {
                        onChange({content: value});
                    }
                }}
                placeholder="Напишите задание или объявление..."
            />

            {isAssignment && (
                <Stack spacing={2}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
                        <DateTimePicker
                            label="Дедлайн"
                            value={form.dueAt ? parseISO(form.dueAt) : null}
                            onChange={(date) => onChange({
                                dueAt: date ? format(date, "yyyy-MM-dd'T'HH:mm") : ''
                            })}
                            disabled={disabled}
                            minDateTime={new Date()}
                            slotProps={{textField: {fullWidth: true}}}
                        />
                    </LocalizationProvider>
                    {!isTestAssignment && (
                        <Stack>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={form.requiresGrading}
                                        onChange={(e) => onChange({
                                            requiresGrading: e.target.checked,
                                            maxScore: e.target.checked ? 50 : 0
                                        })}
                                        disabled={disabled}
                                    />
                                }
                                label="Задание с оценкой"
                            />
                            {form.requiresGrading && (
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Typography>Максимум:</Typography>
                                    <ScoreField
                                        value={form.maxScore}
                                        maxValue={100}
                                        setValue={(newValue) => onChange({maxScore: newValue as number})}
                                    />
                                </Stack>
                            )}
                        </Stack>
                    )}
                </Stack>
            )}
        </Stack>
    );
}

export default BasicTaskForm;
