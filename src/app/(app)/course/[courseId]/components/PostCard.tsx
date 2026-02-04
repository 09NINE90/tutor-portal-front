import type {TaskDto} from "@/types/task.interface";
import {Box, Button, Card, CardContent, Chip, Stack, Tooltip, Typography} from "@mui/material";
import {truncateText} from "@/utils/truncateText";
import {AttachFile, KeyboardArrowDown, KeyboardArrowUp} from "@mui/icons-material";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import {useRouter} from "next/navigation";
import {isNumberValid, isTask} from "@/utils/taskUtils";
import React from "react";
import InfoChip from "@/components/utils/infoChip";
import FileButton from "@/components/utils/FileButton";

interface Props {
    isExpanded: boolean;
    longText: boolean;
    toggleTaskExpand: any;
    task: TaskDto;
    courseId: string;
}

const PostCard = ({
                      isExpanded, longText, task, toggleTaskExpand, courseId
                  }: Props) => {

    const router = useRouter();

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        router.push(`/course/${courseId}/task/${task.id}`);
    };

    return (
        <Card
            key={task.id}
            sx={{mb: 3}}
        >
            <CardContent sx={{p: {xs: 3, md: 4}}}>
                <Stack onClick={handleClick}
                       direction="row"
                       justifyContent="space-between"
                       alignItems="flex-start"
                       sx={{mb: 2, '&:hover': {cursor: 'pointer'}}}>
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

                <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                    {toLocaleDateTime(task.createdAt)}
                </Typography>

                <Box sx={{mb: 2}}>
                    <Typography
                        variant="body1"
                        sx={{
                            lineHeight: 1.6,
                            whiteSpace: 'pre-line',
                            transition: 'all 0.2s ease-in-out',
                            ...(isExpanded || !longText ? {} : {
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }),
                        }}
                    >
                        {task.body}
                    </Typography>

                    {longText && !isExpanded && (
                        <Button
                            variant="text"
                            size="small"
                            onClick={() => toggleTaskExpand(task.id)}
                            startIcon={<KeyboardArrowDown fontSize="small"/>}
                            sx={{
                                mt: 1,
                                ml: 'auto',
                                display: 'flex',
                                minWidth: 'auto',
                                px: 1.5,
                                py: 0.5,
                                fontSize: '0.8rem',
                                textTransform: 'none',
                                justifyContent: 'flex-end',
                            }}
                        >
                            показать полностью
                        </Button>
                    )}

                    {isExpanded && (
                        <Button
                            variant="text"
                            size="small"
                            onClick={() => toggleTaskExpand(task.id)}
                            startIcon={<KeyboardArrowUp fontSize="small"/>}
                            sx={{
                                mt: 1,
                                ml: 'auto',
                                display: 'flex',
                                minWidth: 'auto',
                                px: 1.5,
                                py: 0.5,
                                fontSize: '0.8rem',
                                textTransform: 'none',
                                color: 'primary.main',
                                justifyContent: 'flex-end',
                            }}
                        >
                            свернуть
                        </Button>
                    )}
                </Box>

                <Stack direction={{xs: 'column', sm: 'row'}}
                       spacing={1}
                       sx={{
                           mb: 2,
                           alignItems: 'center',
                           flexWrap: 'wrap',
                           justifyContent: 'start'
                       }}
                >
                    {task.dueAt && (
                        <InfoChip text={`Сдать до ${toLocaleDateTime(task.dueAt)}`}/>
                    )}
                    {!task.dueAt && isTask(task) && (
                        <InfoChip text={'Без дедлайна'}/>
                    )}

                    {task.requiresGrading && (
                        <InfoChip text={`Максимум: ${task.maxScore} баллов`}/>
                    )}
                    {isTask(task) && !task.requiresGrading && (
                        <InfoChip text={'Задание без оценки'}/>
                    )}
                </Stack>

                {task.files && task.files.length > 0 && (
                    <Stack direction={{xs: 'column', md: 'row'}} flexWrap="wrap" spacing={1} sx={{mb: 2}}>
                        {task.files.map((file) => (
                            <FileButton key={file.id} file={file}/>
                        ))}
                    </Stack>
                )}
            </CardContent>
        </Card>
    )
}

export default PostCard;