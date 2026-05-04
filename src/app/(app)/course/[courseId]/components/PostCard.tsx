import type {TaskDto} from "@/types/task.interface";
import {Box, Button, Card, CardContent, Chip, IconButton, Stack, Tooltip, Typography} from "@mui/material";
import {KeyboardArrowDown, KeyboardArrowUp} from "@mui/icons-material";
import {toLocaleDateTime} from "@/utils/dateTimeUtils";
import {useRouter} from "next/navigation";
import React from "react";
import InfoChip from "@/components/utils/infoChip";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import FileButton from "@/components/utils/FileButton";
import {getPointByValue} from "@/utils/textUtils";
import {getPermissions} from "@/app/api/apiFactory";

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

    const canSubmitTask = () => {
        return getPermissions().includes('TASK_SUBMIT');
    };

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        router.push(`/course/${courseId}/task/${task.id}`);
    };

    return (
        <Card
            elevation={0}
            key={task.id}
            sx={{mb: {xs: 2, md: 3}}}
        >
            <CardContent sx={{p: {xs: 3, md: 4}}}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{mb: 1}}
                >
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

                    <IconButton
                        sx={{
                            transition: 'all 0.2s ease-in-out',
                            bgcolor: 'primary.main',
                            '&:hover': {scale: 1.1}
                        }}
                        onClick={handleClick}
                    >
                        <OpenInNewIcon fontSize='small' sx={{color: 'white'}}/>
                    </IconButton>
                </Stack>

                <Chip
                    label={task.typeRu}
                    size="small"
                    color={task.type === 'ANNOUNCEMENT' ? 'default' : 'primary'}
                    sx={{width: 'fit-content', mb: 2}}
                />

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
                           alignItems: 'end',
                           justifyContent: 'end'
                       }}
                >
                    {task.dueAt && (
                        <InfoChip text={`Сдать до ${toLocaleDateTime(task.dueAt)}`}/>
                    )}
                    {(task.requiresGrading || task.maxScore) && (
                        <InfoChip text={`Максимум: ${getPointByValue(task.maxScore || null)}`}/>
                    )}
                </Stack>

                {canSubmitTask() && task.testId && (
                    <Button
                        variant='contained'
                        onClick={() => router.push(`/course/${courseId}/test/${task.testId}`)}
                    >
                        Перейти в тест
                    </Button>
                )}
                {task.files && task.files.length > 0 && (
                    <Stack direction={{xs: 'column', sm: 'row'}} useFlexGap flexWrap="wrap" spacing={1}
                           sx={{mt: 2, justifyContent: 'end'}}>
                        {task.files.map((file) => (
                            <FileButton key={file.id} file={file}/>
                        ))}
                    </Stack>
                )}
                <Typography variant="body2" color="text.secondary" sx={{pt: 2}}>
                    {toLocaleDateTime(task.createdAt)}
                </Typography>
            </CardContent>
        </Card>
    )
}

export default PostCard;