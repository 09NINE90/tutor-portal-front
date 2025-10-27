import {getPostById} from "@/app/(example)/blog/data/post";
import {Box, Card, CardContent, Typography} from "@mui/material";

export default async function Page(props: PageProps<'/blog/[slug]'>) {
    const {slug} = await props.params;
    const postId = parseInt(slug);
    const post = await getPostById(postId);
    return (
        <Box sx={{mt: 5, px: {xs: 2, md: 15}}}>
            <Card variant="outlined">
                <CardContent>
                    <Typography variant="h3">Post {post?.title}</Typography>
                    <Typography variant="body1">{post?.content}</Typography>
                    <Typography variant="subtitle2">{post?.author}</Typography>
                </CardContent>
            </Card>
        </Box>
    );

}