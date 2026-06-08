import { Box, Typography, IconButton, Tooltip, CircularProgress } from "@mui/material";
import React, { useRef, useState, useCallback } from "react";
import ImageIcon from '@mui/icons-material/Image';
import DeleteIcon from '@mui/icons-material/Delete';
import toast from "react-hot-toast";

interface UploadedImage {
    file: File;
    preview: string;
}

interface ImageUploadAreaProps {
    imageUrl: string | null;
    onImageChange: (image: UploadedImage | null) => void;
    onImageRemove: () => void;
    loading?: boolean;
    disabled?: boolean;
}

export const ImageUploadArea: React.FC<ImageUploadAreaProps> = ({
                                                                    imageUrl,
                                                                    onImageChange,
                                                                    onImageRemove,
                                                                    loading = false,
                                                                    disabled = false
                                                                }) => {
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const processImageFile = useCallback((file: File) => {
        if (!file.type.startsWith('image/')) {
            toast.error('Пожалуйста, выберите изображение');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Изображение не должно превышать 5MB');
            return;
        }

        const preview = URL.createObjectURL(file);
        onImageChange({ file, preview });
    }, [onImageChange]);

    const handleClick = () => {
        if (!disabled) {
            fileInputRef.current?.click();
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processImageFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processImageFile(e.target.files[0]);
        }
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
                    borderColor: dragActive ? 'primary.main' : 'divider',
                    borderRadius: 2,
                    m: 2,
                    cursor: disabled ? 'default' : 'pointer',
                    position: 'relative',
                    height: { xs: 200, md: 320 },
                    overflow: 'hidden',
                    bgcolor: 'action.hover',
                    transition: 'all 0.2s',
                    '&:hover': {
                        borderColor: 'primary.main',
                        bgcolor: 'action.selected',
                    }
                }}
            >
                {imageUrl ? (
                    <>
                        <Box
                            component="img"
                            src={imageUrl}
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                opacity: loading ? 0.3 : 1
                            }}
                        />

                        <Tooltip title="Удалить изображение">
                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onImageRemove();
                                }}
                                sx={{
                                    position: 'absolute',
                                    bottom: 16,
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    bgcolor: 'rgba(0,0,0,0.7)',
                                    color: 'white',
                                    '&:hover': {
                                        bgcolor: 'rgba(0,0,0,0.9)'
                                    },
                                    zIndex: 2
                                }}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Tooltip>
                    </>
                ) : (
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%'
                        }}
                    >
                        <ImageIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                        <Typography color="text.secondary" align="center">
                            {dragActive ? 'Отпустите для загрузки' : 'Нажмите или перетащите изображение'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                            PNG, JPG, GIF до 5MB
                        </Typography>
                    </Box>
                )}

                {loading && (
                    <Box
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            zIndex: 2
                        }}
                    >
                        <CircularProgress />
                    </Box>
                )}
            </Box>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
            />
        </>
    );
};