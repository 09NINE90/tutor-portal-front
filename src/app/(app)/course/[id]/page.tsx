'use client';

import {useParams} from "next/navigation";
import {Typography} from "@mui/material";

export default async function CoursePage() {
    const params = useParams();
    const id = params.id as string;
    return (
        <Typography color='textSecondary'>
            {id}
        </Typography>
    );
}