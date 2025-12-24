import {Box, Card, Skeleton} from "@mui/material";

export default function CourseCardSkeleton() {
    return (
        <Card
            sx={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Box sx={{ width: '100%', mb: 2 }}>
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={200}
                    animation="wave"
                />
            </Box>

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
            </Box>
        </Card>
    )
}