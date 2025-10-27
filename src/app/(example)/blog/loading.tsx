import PostSkeleton from "@/app/(example)/blog/components/post/postSkeleton";
import {Box} from "@mui/material";

export default function BlogLoading() {
    return (
        <Box sx={{px: {xs: 2, md: 15}}}>
            {Array.from({length: 6}).map((_, index) => (
                <div key={index}>
                    <PostSkeleton/>
                </div>
            ))}
        </Box>
    );
}