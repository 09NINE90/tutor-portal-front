import PageContainer from "@/components/PageContainer";
import {Box, Card, Divider, Skeleton, Stack} from "@mui/material";
import Grid from "@mui/material/Grid";

const ProfileLoading = () => {
    return (
        <PageContainer showBack={false}>
            <Box sx={{px: {xs: 2, md: 0}}}>
                <Grid container justifyContent="center">
                    <Grid size={{xs: 12, sm: 10, md: 7}}>
                        <Card elevation={0} sx={{p: {xs: 3, md: 4}}}>
                            {/* Аватар и имя */}
                            <Stack spacing={3}>
                                <Stack direction="row" spacing={3} alignItems="center">
                                    <Skeleton variant="circular" width={80} height={80}/>
                                    <Box flex={1}>
                                        <Skeleton variant="text" sx={{fontSize: '2rem', width: '60%'}}/>
                                        <Skeleton variant="text" sx={{fontSize: '0.875rem', width: '40%'}}/>
                                    </Box>
                                </Stack>

                                <Divider/>

                                {/* Личные данные */}
                                <Box>
                                    <Skeleton variant="text" sx={{fontSize: '1.25rem', width: '30%'}}/>
                                    <Grid container spacing={2} sx={{mt: 1}}>
                                        <Grid size={6}>
                                            <Skeleton variant="text" sx={{fontSize: '0.75rem', width: '80%'}}/>
                                            <Skeleton variant="text" sx={{fontSize: '1rem', width: '60%'}}/>
                                        </Grid>
                                        <Grid size={6}>
                                            <Skeleton variant="text" sx={{fontSize: '0.75rem', width: '80%'}}/>
                                            <Skeleton variant="text" sx={{fontSize: '1rem', width: '60%'}}/>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Stack>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </PageContainer>
    );
}

export default ProfileLoading;