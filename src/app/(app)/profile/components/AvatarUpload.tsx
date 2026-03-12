'use client';

import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Avatar, Box, IconButton, Paper, Skeleton, Typography} from "@mui/material";
import {CloudUpload} from "@mui/icons-material";
import AvatarConfirmDialog from "./AvatarConfirmDialog";
import EditIcon from "@mui/icons-material/Edit";

interface AvatarUploadProps {
    avatarUrl: string | null;
    firstNameInitial: string;
    uploading: boolean;
    onAvatarChange: (file: File) => Promise<void>;
    size?: 'small' | 'medium' | 'large';
    onClick?: () => void;
}

export default function AvatarUpload({
                                         avatarUrl,
                                         firstNameInitial,
                                         uploading,
                                         onAvatarChange,
                                         size = 'medium',
                                         onClick
                                     }: AvatarUploadProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [dragOver, setDragOver] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [confirmFile, setConfirmFile] = useState<File | null>(null);
    const [confirmPreview, setConfirmPreview] = useState<string | null>(null);
    const [imageLoaded, setImageLoaded] = useState(false);

    const sizes = {
        small: {width: 64, height: 64, fontSize: '1.5rem'},
        medium: {width: 80, height: 80, fontSize: '2rem'},
        large: {width: 120, height: 120, fontSize: '2.5rem'}
    };

    useEffect(() => {
        setImageLoaded(false);
    }, [avatarUrl]);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    const handleAvatarClick = useCallback(() => {
        onClick?.();
        fileInputRef.current?.click();
    }, [onClick]);


    const handleFileSelect = (file: File) => {
        setConfirmFile(file);
        setConfirmPreview(URL.createObjectURL(file));
        setConfirmOpen(true);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file?.type.startsWith('image/')) {
            handleFileSelect(file);
        }
    };

    const handleConfirm = async () => {
        if (confirmFile) {
            await onAvatarChange(confirmFile);
        }
        setConfirmOpen(false);
        setConfirmFile(null);
        setConfirmPreview(null);
        if (confirmPreview) URL.revokeObjectURL(confirmPreview);
    };

    return (
        <>
            <Box
                sx={{
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&.drag-over': {
                        transform: 'scale(1.05)',
                        '& .upload-overlay': {
                            opacity: 1
                        }
                    },
                    '&:hover:not(.drag-over)': {
                        transform: 'scale(1.05)',
                        '& .upload-overlay': {
                            opacity: 0.8
                        }
                    }
                }}
                className={dragOver ? 'drag-over' : ''}
                onClick={handleAvatarClick}
                onDrop={handleDrop}
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                }}
                onDragLeave={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                }}
            >
                {!imageLoaded && avatarUrl && (
                    <Skeleton
                        variant="circular"
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: sizes[size].width,
                            height: sizes[size].width,
                            zIndex: 1
                        }}
                        animation="wave"
                    />
                )}

                <Avatar
                    src={avatarUrl || "/profile.jpg"}
                    onLoad={handleImageLoad}
                    sx={{
                        width: sizes[size].width,
                        height: sizes[size].width,
                        bgcolor: 'background.paper',
                        fontSize: sizes[size].fontSize,
                        fontWeight: 700,
                        opacity: (imageLoaded && !uploading) ? 1 : 0,
                        transition: 'opacity 0.4s ease-in-out',
                        position: 'relative',
                        zIndex: 2
                    }}
                >
                    {firstNameInitial}
                </Avatar>

                <IconButton
                    size="small"
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: 28,
                        height: 28,
                        bgcolor: 'primary.main',
                        color: 'white',
                        boxShadow: 2,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                            bgcolor: 'primary.dark',
                            transform: 'scale(1.1)',
                            boxShadow: 3
                        },
                        zIndex: 5,
                        border: 2,
                        borderColor: 'background.paper',
                        ml: '-8px',
                        mt: '-8px'
                    }}
                >
                    <EditIcon fontSize="small" sx={{fontSize: '1rem'}} />
                </IconButton>

                <Paper className="upload-overlay" sx={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'rgba(0,0,0,0.6)',
                    color: 'white',
                    opacity: 0,
                    transition: 'opacity 0.2s',
                    gap: 1,
                    pointerEvents: 'none',
                    zIndex: 3
                }}
                >
                    <CloudUpload fontSize="small"/>
                    <Typography variant="caption">
                        Изменить фото
                    </Typography>
                </Paper>

                {uploading && (
                    <Skeleton
                        variant="circular"
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: sizes[size].width,
                            height: sizes[size].width,
                            zIndex: 4
                        }}
                    />
                )}
            </Box>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                style={{display: 'none'}}
            />


            <AvatarConfirmDialog
                open={confirmOpen}
                preview={confirmPreview}
                fileName={confirmFile?.name || ''}
                fileSize={confirmFile?.size || 0}
                onConfirm={handleConfirm}
                onCancel={() => {
                    setConfirmOpen(false);
                    setConfirmFile(null);
                    setConfirmPreview(null);
                }}
                uploading={uploading}
            />
        </>
    );
}
