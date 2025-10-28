import Post from "@/app/(example)/blog/components/post/post";
import {getPosts} from "@/app/(example)/blog/data/post";
import {Box} from "@mui/material";


export default async function Page() {
    const posts = await getPosts();

    return (
        <Box sx={{display: 'flex', flexDirection: 'column', gap: 3, px: {xs: 2, md: 15}}}>
            {posts.map((post) => (
                <div key={post.id}>
                    <Post post={post}/>
                </div>
            ))}
        </Box>
    )
}