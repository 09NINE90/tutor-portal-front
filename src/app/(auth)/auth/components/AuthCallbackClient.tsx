'use client'

import {useEffect} from "react";
import {useRouter} from "next/navigation";
import {Box, CircularProgress} from "@mui/material";
import {deleteAuthData, setAuthData} from "@/app/api/apiFactory";

type Props = {
    token: string | null;
    permissions: string | null;
};

const parsePermissions = (value: string | null): string[] => {
    if (!value) return [];

    const normalized = value.trim();

    if (!normalized.startsWith('[') || !normalized.endsWith(']')) {
        return [];
    }

    const content = normalized.slice(1, -1).trim();
    if (!content) return [];

    return content
        .split(',')
        .map(item => item.trim())
        .filter(Boolean);
};

const AuthCallbackClient = ({token, permissions}: Props) => {
    const router = useRouter();

    useEffect(() => {
        if (token) {
            setAuthData(token, parsePermissions(permissions));
            router.replace("/courses");
        } else {
            deleteAuthData();
            router.replace("/auth/login");
        }
    }, [token, permissions, router]);

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            bgcolor: 'background.paper',
        }}>
            <CircularProgress size={50}/>
        </Box>
    );
};

export default AuthCallbackClient;