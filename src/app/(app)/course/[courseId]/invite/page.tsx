'use client';
import {useEffect, useState} from 'react';
import {useParams, useSearchParams} from 'next/navigation';
import {useRouter} from 'next/navigation';
import type {ApiError} from "@/types/apiError.interface";
import {normalizeApiError} from "@/utils/normalizeApiError";
import {coursesApi} from "@/app/lib/apiClient";
import {LOGIN_REDIRECT} from "@/constants";
import {Box, CircularProgress} from "@mui/material";

export default function CourseInvitePage() {
    const router = useRouter();
    const params = useParams();
    const searchParams = useSearchParams();

    const courseId = params.courseId as string;
    const token = searchParams.get('token');
    const [error, setError] = useState<ApiError | null>(null);
    const [status, setStatus] = useState<'loading' | 'joining' | 'success' | 'error'>('loading');

    useEffect(() => {
        const joinCourse = async () => {
            if (!token || !courseId) {
                setStatus('error');
                return;
            }

            try {
                setStatus('joining');
                setError(null);
                const res = await coursesApi.post(`${courseId}/join`, {token: token})

                setStatus('success');
                router.push(`/course/${courseId}`);
            } catch (err) {
                const error = normalizeApiError(err);
                setError(error);
                if (error.status === 401) {
                    localStorage.setItem(LOGIN_REDIRECT, `/course/${courseId}/invite?token=${token}`);
                    router.push('/auth/login');
                } else {
                    setStatus('error');
                }
            }
        };

        joinCourse();
    }, [courseId, token, router]);

    if (status === 'joining') {
        return (
            <Box display="flex" flexDirection="column" alignItems="center" gap={2} p={4}>
                <CircularProgress/>
            </Box>
        );
    }

    if (status === 'error' && error) {
        throw error;
    }

    if (status === 'success') {
        return null;
    }

    return (
        <Box display="flex" flexDirection="column" alignItems="center" gap={2} p={4}>
            <CircularProgress/>
        </Box>
    );
}
