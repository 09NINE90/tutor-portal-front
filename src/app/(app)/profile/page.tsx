'use client';

import {useEffect, useState} from 'react';
import {api} from '@/app/lib/apiClient';
import {Box, Typography} from "@mui/material";

export default function ProfilePage() {
    const [text, setText] = useState('');
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await api.get('/profile');
                setText(res.data);
            } catch (err) {
                setError(err);
            }
        })();
    }, []);

    if (error) {
        throw error;
    }

    return (
        <Box>
            <Typography color='textPrimary'>
                {text}
            </Typography>
        </Box>
    );
}
