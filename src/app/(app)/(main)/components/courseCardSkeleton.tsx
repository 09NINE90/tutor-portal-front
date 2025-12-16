import {Box, Card, Skeleton} from "@mui/material";

export default function CourseCardSkeleton() {
    return (
        <Card>
            <Skeleton
                variant="rectangular"
                width="100%"
                height={200}
                sx={{mb: 2}}
                animation="wave"
            />

            <Box sx={{p: 2}}>
                <Skeleton
                    variant="text"
                    height={32}
                    sx={{mb: 1}}
                    animation="wave"
                />
                <Skeleton
                    variant="text"
                    height={24}
                    width="80%"
                    sx={{mb: 2}}
                    animation="wave"
                />

                {/* Описание */}
                <Skeleton
                    variant="text"
                    height={20}
                    sx={{mb: 1}}
                    animation="wave"
                />
                <Skeleton
                    variant="text"
                    height={20}
                    width="90%"
                    sx={{mb: 1}}
                    animation="wave"
                />
                <Skeleton
                    variant="text"
                    height={20}
                    width="70%"
                    sx={{mb: 3}}
                    animation="wave"
                />
            </Box>
        </Card>
    )
}