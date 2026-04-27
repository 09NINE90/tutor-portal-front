import {Suspense} from "react";
import {Box, CircularProgress} from "@mui/material";
import AuthCallbackClient from "@/app/(auth)/auth/components/AuthCallbackClient";

type AuthCallbackPageProps = {
    searchParams: Promise<{
        token?: string;
        permissions?: string;
    }>;
};

const Loader = () => (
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

export default async function AuthCallbackPage({searchParams}: AuthCallbackPageProps) {
    const params = await searchParams;

    return (
        <Suspense fallback={<Loader />}>
            <AuthCallbackClient
                token={params.token ?? null}
                permissions={params.permissions ?? null}
            />
        </Suspense>
    );
}