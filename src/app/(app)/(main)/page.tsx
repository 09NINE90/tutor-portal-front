import {Grid,} from "@mui/material";
import CourseCard from "@/app/(app)/(main)/components/courseCard";
import {getCourses} from "@/app/(app)/(main)/data/course";

export default async function Page() {
    const courses = await getCourses()

    return (
        <Grid container spacing={3} p={2}>
            {courses.map((item, index) => (
                    <Grid size={2} key={index}>
                        <CourseCard course={item}/>
                    </Grid>
                )
            )}
        </Grid>
    )
}