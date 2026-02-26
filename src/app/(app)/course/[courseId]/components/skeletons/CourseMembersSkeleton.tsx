import {Box, Card, CardContent, Skeleton, Stack} from "@mui/material";

const CourseMembersSkeleton = () => (
    <Card elevation={0}>
        <CardContent sx={{p: {xs: 3, md: 4}}}>
            <Skeleton
                variant="text"
                sx={{fontSize: '1.5rem', width: '160px', height: '32px', mb: 2}}
            />
            <Stack spacing={2}>
                {Array.from({length: 3}).map((_, i) => (
                    <Box key={i} sx={{display: 'flex', alignItems: 'center', gap: 2, p: 2}}>
                        <Skeleton variant="circular" width={40} height={40}/>
                        <Box sx={{flex: 1}}>
                            <Skeleton width="70%"/>
                        </Box>
                        <Skeleton variant="rounded" width={90} height={24}/>
                    </Box>
                ))}
            </Stack>
        </CardContent>
    </Card>
);

export default CourseMembersSkeleton;