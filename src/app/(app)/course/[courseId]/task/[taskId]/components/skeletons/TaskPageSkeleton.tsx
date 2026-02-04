import PageContainer from "@/components/PageContainer";
import {Box, Card, CardContent, Skeleton, Stack} from "@mui/material";

const TaskPageSkeleton = () => {
    return (
        <PageContainer>
            <Box sx={{
                maxWidth: {xs: '100%', sm: '80%'},
                mx: 'auto',
                px: {xs: 2, md: 4},
            }}>
                <Card elevation={0} sx={{ overflow: 'hidden' }}>
                    <CardContent sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        p: {xs: 3, md: 4},
                        gap: 3
                    }}>
                        {/* Заголовок */}
                        <Skeleton
                            variant="text"
                            sx={{
                                fontSize: '2rem',
                                fontWeight: 'bold',
                                height: 48,
                                width: '70%'
                            }}
                        />

                        {/* Тело задания */}
                        <Skeleton
                            variant="rectangular"
                            height={120}
                            sx={{
                                borderRadius: 1,
                                mb: 2
                            }}
                        />
                        <Skeleton
                            variant="rectangular"
                            height={80}
                            sx={{ borderRadius: 1 }}
                        />

                        {/* Divider */}
                        <Skeleton variant="rectangular" height={1} width="100%" />

                        {/* DueAtText */}
                        <Skeleton variant="rounded" height={32} width="150px" />

                        {/* MaxScoreText */}
                        <Skeleton variant="rounded" height={24} width="120px" />

                        {/* Файлы */}
                        <Stack spacing={2}>
                            <Skeleton variant="text" width="120px" height={24} />
                            <Stack direction={{xs: 'column', md: 'row'}} flexWrap="wrap" spacing={1}>
                                {Array(3).fill(0).map((_, i) => (
                                    <Skeleton
                                        key={i}
                                        variant="rectangular"
                                        height={40}
                                        width={140}
                                        sx={{ borderRadius: 2 }}
                                    />
                                ))}
                            </Stack>
                        </Stack>
                    </CardContent>
                </Card>
            </Box>
        </PageContainer>
    )
}

export default TaskPageSkeleton;