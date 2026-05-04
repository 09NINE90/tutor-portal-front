import {Box, Button, useMediaQuery} from "@mui/material";
import React from "react";
import {useRouter} from "next/navigation";
import {theme} from "@theme/theme";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";

const PageContainer = ({showBack = true, backLink = null,children}: any) => {

    const router = useRouter();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const handleBack = () => {
        if (!backLink){
            router.back();
            return;
        }
        router.push(backLink);
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                pt: {xs: 1, sm: 2, md: 4}
            }}
        >
            <Button
                onClick={handleBack}
                startIcon={<ArrowLeftIcon/>}
                sx={{
                    ml: 3,
                    display: isMobile || !showBack ? 'none' : null,
                    position: 'absolute',
                    color: 'text.secondary',
                    borderColor: 'divider',
                    '&:hover': {
                        borderColor: 'primary.main',
                        bgcolor: 'primary.50',
                        color: 'primary.main'
                    }
                }}
                variant="text"
                size='large'
            >
                Назад
            </Button>
            {children}
        </Box>
    );
};

export default PageContainer;