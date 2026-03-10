'use client';

import {AttachFile} from "@mui/icons-material";
import React, {useRef, useState} from "react";
import {Box, Chip, Stack, Tooltip, Typography} from "@mui/material";
import {truncateText} from "@/utils/truncateText";
import {ACCEPTED_FILES_FOR_CREATE_TASK} from "@/constants";

interface FileUploadAreaProps {
    files: File[];
    onFilesChange: (files: FileList) => void;
    onRemoveFile: (index: number) => void;
    maxFiles: number;
    disabled?: boolean;
}

export function FileUploadArea({files, onFilesChange, onRemoveFile, maxFiles, disabled}: FileUploadAreaProps) {
    const [dragActive, setDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => !disabled && inputRef.current?.click();
    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(e.type === 'dragover' || e.type === 'dragenter');
    };
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        onFilesChange(e.dataTransfer.files);
    };

    return (
        <>
            <Box
                onClick={handleClick}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                sx={{
                    border: '2px dashed',
                    borderColor: dragActive ? 'primary.light' : 'primary.main',
                    borderRadius: 2,
                    p: 3,
                    textAlign: 'center',
                    cursor: disabled ? 'default' : 'pointer',
                    bgcolor: dragActive ? 'action.hover' : 'background.paper',
                    minHeight: 'fit-content',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    opacity: disabled ? 0.6 : 1
                }}
            >
                <AttachFile sx={{fontSize: 32, color: 'grey.500'}}/>
                <Typography variant="body1" color="text.secondary">
                    {dragActive ? 'Отпустите файлы' : 'Перетащите файлы сюда'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    или кликните (макс. {maxFiles} файлов, PDF/DOC/JPG/PNG/TXT)
                </Typography>
                <Typography variant="caption" color={files.length >= maxFiles ? 'error.main' : 'primary.main'}>
                    Выбрано: {files.length}/{maxFiles}
                </Typography>
            </Box>

            <input
                ref={inputRef}
                type="file"
                multiple
                accept={ACCEPTED_FILES_FOR_CREATE_TASK}
                disabled={disabled || files.length >= maxFiles}
                style={{display: 'none'}}
                onChange={(e) => e.target.files && onFilesChange(e.target.files)}
            />

            {/* Чипы файлов */}
            {files.length > 0 && (
                <Stack direction="row" flexWrap="wrap" gap={1}>
                    {files.map((file, index) => (
                        <Tooltip key={index} title={file.name}>
                            <Chip
                                key={index}
                                label={`${truncateText(file.name, 25)} (${(file.size / 1024).toFixed(0)}KB`}
                                onDelete={() => onRemoveFile(index)}
                                color="primary"
                                size="small"
                                variant="outlined"
                                disabled={disabled}
                            />
                        </Tooltip>
                    ))}
                </Stack>
            )}
        </>
    );
}
