'use client';

import React, {type ReactNode} from 'react';
import {
    Box,
    Modal as MUIModal,
    Fade,
    type BackdropProps,
    Backdrop,
    Typography,
    IconButton
} from '@mui/material';
import CloseIcon from "@mui/icons-material/Close";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: string;
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
    fullWidth?: boolean;
    fullScreen?: boolean | Record<string, boolean>;
    width?: string | number | Record<string, string | number>;
    height?: string | number | Record<string, string | number>;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'auto';
    disableBackdropClick?: boolean;
    disableEscapeKeyDown?: boolean;
}

interface SizeStyles {
    maxWidth: number | string;
    maxHeight: number | string;
}

const Modal: React.FC<ModalProps> = ({
                                         open,
                                         onClose,
                                         children,
                                         title,
                                         maxWidth = 'sm',
                                         fullWidth = true,
                                         fullScreen = false,
                                         width,
                                         height,
                                         size = 'md',
                                         disableBackdropClick = false,
                                         disableEscapeKeyDown = false
                                     }) => {
    const getSizeStyles = (size: 'sm' | 'md' | 'lg' | 'xl' | 'auto'): SizeStyles => {
        const sizes: Record<string, SizeStyles> = {
            sm: {maxWidth: 400, maxHeight: 300},
            md: {maxWidth: 600, maxHeight: 500},
            lg: {maxWidth: 900, maxHeight: 700},
            xl: {maxWidth: 1200, maxHeight: '90vh'},
            auto: {maxWidth: 'auto', maxHeight: 'auto'}
        };

        return sizes[size] || sizes.auto;
    };
    const modalWidth = width ?? getSizeStyles(size).maxWidth;
    const modalHeight = height ?? getSizeStyles(size).maxHeight;


    return (
        <MUIModal
            open={open}
            onClose={(event, reason) => {
                if (!disableBackdropClick && reason === 'backdropClick') {
                    onClose();
                }
                if (!disableEscapeKeyDown && reason === 'escapeKeyDown') {
                    onClose();
                }
            }}
            closeAfterTransition
            slots={{backdrop: Backdrop}}
            slotProps={{
                backdrop: {
                    timeout: 500
                } as BackdropProps
            }}
        >
            <Fade in={open}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: fullScreen ? '100vw' : modalWidth,
                        height: fullScreen ? '100vh' : modalHeight,
                        maxWidth: fullScreen ? '100vw' : modalWidth,
                        maxHeight: fullScreen ? '100vh' : modalHeight,
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        borderRadius: fullScreen ? 0 : 2,
                        outline: 'none',
                        overflow: 'auto',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    {/* Header */}
                    {(title || !disableBackdropClick) && (
                        <Box
                            sx={{
                                p: 3,
                                pb: 2,
                                borderBottom: 1,
                                borderColor: 'divider',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexShrink: 0
                            }}
                        >
                            {title && (
                                <Typography variant="h6"
                                            component="h2"
                                            color='textPrimary'
                                >
                                    {title}
                                </Typography>
                            )}
                            {!disableBackdropClick && (
                                <IconButton
                                    onClick={onClose}
                                    sx={{
                                        color: 'text.secondary',
                                        '&:hover': {
                                            color: 'error.dark',
                                            bgcolor: 'error.light'
                                        },
                                        width: 32,
                                        height: 32,
                                    }}
                                    size="small"
                                >
                                    <CloseIcon/>
                                </IconButton>
                            )}
                        </Box>
                    )}

                    {/* Content */}
                    <Box
                        sx={{
                            p: 3,
                            flex: 1,
                            overflow: 'auto',
                        }}
                    >
                        {children}
                    </Box>
                </Box>
            </Fade>
        </MUIModal>
    );
};

export default Modal;
