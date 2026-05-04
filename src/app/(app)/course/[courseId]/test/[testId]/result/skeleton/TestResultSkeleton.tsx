import {Box, Card, CardContent, Skeleton, Stack} from "@mui/material";

const TestResultSkeleton = () => {
    return (
        <Box sx={{maxWidth: 900, mx: 'auto', px: {xs: 2, md: 4}}}>
            <Card sx={{p: 4, mb: 4}}>
                <Skeleton variant="text" sx={{fontSize: '2rem', width: '60%', mb: 3}}/>
                <Stack direction={{xs: 'column', md: 'row'}} spacing={3}>
                    <Skeleton variant="rectangular" width={120} height={40}/>
                    <Skeleton variant="rectangular" width={100} height={40}/>
                </Stack>
                <Skeleton variant="rectangular" height={60} sx={{mt: 2}}/>
            </Card>

            <Stack spacing={3}>
                {[1, 2, 3].map((i) => (
                    <Card key={i} sx={{p: {xs: 1, md: 3}}}>
                        <CardContent>
                            <Skeleton variant="text" sx={{fontSize: '1.25rem', width: '40%', mb: 2}}/>
                            <Skeleton variant="text" sx={{width: '80%', mb: 2}}/>
                            <Stack spacing={2}>
                                <Skeleton variant="rectangular" height={80}/>
                                <Skeleton variant="rectangular" height={80}/>
                            </Stack>
                        </CardContent>
                    </Card>
                ))}
            </Stack>
        </Box>
    );
};

export default TestResultSkeleton;
