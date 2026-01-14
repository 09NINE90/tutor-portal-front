'use client';

import React from 'react';
import {Avatar, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography} from "@mui/material";
import {CloudUpload} from "@mui/icons-material";
import {truncateText} from "@/utils/truncateText";

interface Props {
    open: boolean;
    preview: string | null;
    fileName: string;
    fileSize: number;
    onConfirm: () => void;
    onCancel: () => void;
    uploading: boolean;
}

export default function AvatarConfirmDialog({
                                                open,
                                                preview,
                                                fileName,
                                                fileSize,
                                                onConfirm,
                                                onCancel,
                                                uploading
                                            }: Props) {
    return (
        <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
            <DialogTitle>Подтвердить загрузку аватара</DialogTitle>
            <DialogContent sx={{p: 3}}>
                <Stack spacing={2} alignItems="center">
                    <Avatar src={preview || ''} sx={{width: 120, height: 120}} variant="square"/>
                    <Typography variant="body1" textAlign="center">
                        Загрузить это изображение?
                    </Typography>
                    <Typography variant="caption" color="text.secondary" textAlign="center">
                        {truncateText(fileName, 30)} ({(fileSize / 1024).toFixed(1)} KB)
                    </Typography>
                </Stack>
            </DialogContent>
            <DialogActions sx={{p: 3}}>
                <Button onClick={onCancel} variant="outlined">Отмена</Button>
                <Button
                    onClick={onConfirm}
                    variant="contained"
                    startIcon={<CloudUpload/>}
                    disabled={uploading}
                >
                    {uploading ? 'Загружается...' : 'Да, загрузить'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
