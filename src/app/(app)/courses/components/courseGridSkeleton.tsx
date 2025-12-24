import Grid from "@mui/material/Grid";
import CourseCardSkeleton from "@/app/(app)/courses/components/courseCardSkeleton";
import React from "react";

export default function CourseGridSkeleton() {
    return (
        <Grid container spacing={3} p={2}>
            {Array.from({length: 6}).map((_, index) => (
                <Grid
                    key={index}
                    size={{xs: 12, sm: 6, md: 2}}
                >
                    <CourseCardSkeleton/>
                </Grid>
            ))}
        </Grid>
    )
}