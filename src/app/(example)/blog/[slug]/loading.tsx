import {Box} from "@mui/material";
import PostSkeleton from "@/app/(example)/blog/components/post/postSkeleton";

export default function PostLoading() {
    return (
        <Box sx={{mt: 5, px: {xs: 2, md: 15}}}>
            <PostSkeleton/>
        </Box>
    );
}