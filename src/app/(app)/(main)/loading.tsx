import {Grid} from "@mui/material";
import CourseCardSkeleton from "@/app/(app)/(main)/components/courseCardSkeleton";

export default function MainLoading() {

    return (
        <Grid container spacing={3} p={2}>
            {Array.from(new Array(9)).map((_, index) => (
                <Grid size={2} key={index}>
                    <CourseCardSkeleton/>
                </Grid>
            ))}
        </Grid>
    )
}