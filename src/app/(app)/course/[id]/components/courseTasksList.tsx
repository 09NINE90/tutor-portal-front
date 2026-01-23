import {Box, Button, Card, CardContent, Chip, Skeleton, Stack, Tooltip, Typography} from "@mui/material";
import type {TaskDto} from "@/types/task.interface";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import type {ApiError} from "@/types/apiError.interface";
import React from "react";
import {truncateText} from "@/utils/truncateText";
import {AttachFile} from "@mui/icons-material";

interface CourseTasksListProps {
    tasks: TaskDto[];
    tasksError: ApiError | null;
    tasksLoading: boolean;
    setCreateTaskOpen: (open: boolean) => void;
}

export default function CourseTasksList({tasks, tasksError, tasksLoading, setCreateTaskOpen}: CourseTasksListProps) {

    if (tasksError) {
        return (
            <Box sx={{mt: 4}}>
                <Card sx={{textAlign: 'center', py: 6}}>
                    <Typography color="text.secondary" variant="h6">
                        Произошла ошибка получения заданий
                    </Typography>
                    <Typography color="text.secondary" sx={{mt: 1}}>
                        {tasksError.message}
                    </Typography>
                </Card>
            </Box>
        )
    }

    if (tasksLoading) {
        return (
            <Box sx={{mt: 4}}>
                {
                    Array(3).fill(0).map((_, i) => (
                        <Card key={i} sx={{mb: 2}}>
                            <CardContent sx={{py: 3}}>
                                <Skeleton variant="rectangular" height={60} sx={{mb: 2}}/>
                                <Skeleton width="60%"/>
                            </CardContent>
                        </Card>
                    ))
                }
            </Box>
        )
    }

    if (tasks.length === 0) {
        return (
            <Box sx={{mt: 4, display: 'flex', justifyContent: 'center', width: '100%'}}>
                <Card
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        py: 6,
                        px: 4,
                        gap: 3,
                        width: '100%',
                    }}>
                    <Typography color="text.secondary" variant="h6">
                        Заданий пока нет
                    </Typography>

                    <Typography color="text.secondary" variant="body1">
                        Будьте первым, кто создаст задание!
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => setCreateTaskOpen(true)}
                        sx={{
                            width: {xs: "100%", sm: "auto"},
                            px: 4,
                            py: 1.5,
                            fontSize: '1.1rem'
                        }}
                    >
                        Новое задание
                    </Button>
                </Card>
            </Box>

        )
    }

    return (
        <Box sx={{mt: 4}}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{mb: 3}}>
                <Typography variant="h5" color="text.primary" sx={{fontWeight: 600}}>
                    Задания ({tasks.length})
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setCreateTaskOpen(true)}
                    sx={{
                        display: 'block',
                        px: 4,
                        py: 1.5,
                        fontSize: '1.1rem'
                    }}
                >
                    Новое задание
                </Button>
            </Stack>
            {tasks.map((task) => (
                <Card key={task.id} sx={{mb: 3, bgcolor: 'background.paper'}}>
                    <CardContent sx={{p: {xs: 3, md: 4}}}>
                        {/* Заголовок и тип */}
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start"
                               sx={{mb: 2}}>
                            <Tooltip title={task?.title || 'Без названия'}>
                                <Typography variant="h5"
                                            noWrap
                                            sx={{
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                width: '100%',
                                            }}
                                >
                                    {task?.title || 'Без названия'}
                                </Typography>
                            </Tooltip>
                            <Chip
                                label={task.typeRu}
                                size="small"
                                color={task.type === 'ANNOUNCEMENT' ? 'default' : 'primary'}
                            />
                        </Stack>

                        {/* Дата */}
                        <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                            {toLocaleDateTime(task.createdAt)}
                        </Typography>

                        {/* Текст задания */}
                        <Typography variant="body1" sx={{mb: 3, lineHeight: 1.6, whiteSpace: 'pre-line'}}>
                            {task.body}
                        </Typography>

                        {/* Дедлайн */}
                        {task.dueAt && (
                            <Chip
                                label={`До ${toLocaleDateTime(task.dueAt)}`}
                                color="warning"
                                variant="outlined"
                                sx={{mb: 2}}
                            />
                        )}
                        {!task.dueAt && task.type !== 'ANNOUNCEMENT' && (
                            <Chip
                                label='Без дедлайна'
                                color="warning"
                                variant="outlined"
                                sx={{mb: 2}}
                            />
                        )}

                        {/* Файлы */}
                        {task.files && task.files.length > 0 && (
                            <Stack direction={{xs: 'column', md: 'row'}} flexWrap="wrap" spacing={1} sx={{mb: 2}}>
                                {task.files.map((file) => (
                                    <Tooltip title={file.fileName}>
                                        <Button
                                            key={file.id}
                                            href={file.fileUrl}
                                            target="_blank"
                                            download={file.fileName}
                                            variant="outlined"
                                            size="small"
                                            startIcon={<AttachFile sx={{rotate: 45}}/>}
                                            sx={{textTransform: 'none'}}
                                        >
                                            {truncateText(file.fileName, 30)}
                                        </Button>
                                    </Tooltip>
                                ))}
                            </Stack>
                        )}

                        {/* Максимальный балл */}
                        {task.maxScore && (
                            <Typography variant="body2" color="text.secondary">
                                Максимум: {task.maxScore} баллов
                            </Typography>
                        )}
                        {task.type !== 'ANNOUNCEMENT' && !task.maxScore && (
                            <Typography variant="body2" color="text.secondary">
                                Задание без оценки
                            </Typography>
                        )}
                    </CardContent>
                </Card>
            ))
            }
        </Box>
    )
}