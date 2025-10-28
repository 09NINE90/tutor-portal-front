import type {IPost} from "@/types/post.interface";
import Link from "next/link";
import {Card, CardContent, Typography} from "@mui/material";

interface Props {
    post: IPost
}

export default function Post({post}: Props) {
    return (
        <Card variant="outlined">
            <CardContent>
                <Typography variant="h3">Post {post.title}</Typography>
                <Typography variant="body1">{post.content}</Typography>
                <Typography variant="subtitle2">{post.author}</Typography>
                <Link target="_blank" href={`/blog/${post.id}`}>{post.title}</Link>
            </CardContent>
        </Card>
    )
}