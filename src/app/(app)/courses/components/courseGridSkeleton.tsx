import Grid from "@mui/material/Grid";
import CourseCardSkeleton from "@/app/(app)/courses/components/courseCardSkeleton";
import React from "react";
import {Box, Skeleton, Stack} from "@mui/material";

export default function CourseGridSkeleton() {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '90vh',
            width: '100%'
        }}>
            <Box sx={{display: 'flex', flexDirection: 'column', flex: 1, p: 2, gap: 2}}>
                <Stack direction="row" spacing={2} sx={{alignItems: 'center'}}>
                    <Skeleton
                        variant="text"
                        width="20%"
                        height={40}
                        animation="wave"
                    />
                    <Skeleton
                        variant="text"
                        width="30%"
                        height={40}
                        animation="wave"
                    />
                </Stack>
                <Grid container spacing={3}>
                    {Array.from({length: 12}).map((_, index) => (
                        <Grid
                            key={index}
                            size={{xs: 12, sm: 6, md: 3, lg: 2}}
                        >
                            <CourseCardSkeleton/>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    )
}