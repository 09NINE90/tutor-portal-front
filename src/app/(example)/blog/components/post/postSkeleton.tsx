import { Card, CardContent, Skeleton } from "@mui/material";

export default function PostSkeleton() {
    return (
        <Card variant="outlined" sx={{mt: 2}}>
            <CardContent>
                <Skeleton
                    variant="text"
                    height={40}
                    width="80%"
                    sx={{ mb: 2 }}
                />

                <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} width="95%" sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} width="90%" sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} width="85%" sx={{ mb: 3 }} />

                <Skeleton
                    variant="text"
                    height={16}
                    width="30%"
                    sx={{ mb: 2 }}
                />

                <Skeleton variant="text" height={20} width="40%" />
            </CardContent>
        </Card>
    );
}