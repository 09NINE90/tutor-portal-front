import {Box, Button, TextField, IconButton, Typography, Skeleton, InputAdornment} from "@mui/material";
import React, {useState, useCallback} from "react";
import {courseApi} from "@/app/lib/apiClient";
import ImageIcon from '@mui/icons-material/Image';
import CloseIcon from '@mui/icons-material/Close';
import {COURSE_DESC_LIMIT, COURSE_NAME_LIMIT} from "@/constants";
import toast from "react-hot-toast";

interface CreateCourseModalContentProps {
    onClose: () => void;
    onSuccess?: () => void;
}

interface UploadedImage {
    file: File;
    preview: string;
}

export default function CreateCourseModalContent({
                                                     onClose,
                                                     onSuccess
                                                 }: CreateCourseModalContentProps) {
    const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
    const [courseName, setCourseName] = useState<string>("");
    const [courseDescription, setCourseDescription] = useState<string>("");
    const [uploadingImage, setUploadingImage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);

    const handleImageRemove = () => {
        if (uploadedImage) {
            URL.revokeObjectURL(uploadedImage.preview);
            setUploadedImage(null);
        }
    };

    const handleSubmit = async () => {
        if (!courseName.trim() || !courseDescription.trim()) return;

        setUploadingImage(true);
        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('title', courseName);
        formData.append('description', courseDescription);
        if (uploadedImage) {
            formData.append('image', uploadedImage.file);
        }

        try {
            await courseApi.post('/create', formData, {
                headers: {'Content-Type': 'multipart/form-data'}
            });

            toast.success("Курс создан!")
            onSuccess?.();
            onClose();
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
            setUploadingImage(false);
        }
    };

    if (error) {
        throw error;
    }

    return (
        <Box display="flex" flexDirection="column" gap={2} height={'100%'}>
            <ImageUploadArea
                image={uploadedImage}
                onImageChange={setUploadedImage}
                disabled={loading}
                uploading={loading && uploadingImage}
                handleImageRemove={handleImageRemove}
            />

            <TextField
                label={
                    courseName.length > 0 ?
                        `Название курса (${courseName.length}/${COURSE_NAME_LIMIT})` :
                        `Название курса (${COURSE_NAME_LIMIT} символов)`
                }
                fullWidth
                required
                value={courseName}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= COURSE_NAME_LIMIT) {
                        setCourseName(value);
                    }
                }}
            />

            <TextField
                label={
                    courseDescription.length > 0 ?
                        `Описание курса (${courseDescription.length}/${COURSE_DESC_LIMIT})` :
                        `Описание курса (${COURSE_DESC_LIMIT} символов)`
                }
                multiline
                rows={4}
                fullWidth
                required
                value={courseDescription}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= COURSE_DESC_LIMIT) {
                        setCourseDescription(value);
                    }
                }}
                placeholder="Расскажите о вашем курсе подробнее..."
                sx={{
                    '& .MuiInputBase-root': {
                        minHeight: '120px'
                    }
                }}
            />

            <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                disabled={loading || !courseName.trim() || !courseDescription.trim()}
                sx={{mt: 'auto'}}
            >
                {loading ? 'Создается...' : 'Создать курс'}
            </Button>
        </Box>
    );
}

interface ImageUploadAreaProps {
    image: UploadedImage | null;
    onImageChange: (image: UploadedImage | null) => void;
    disabled?: boolean;
    uploading?: boolean;
    handleImageRemove: () => void;
}

function ImageUploadArea({image, onImageChange, disabled, uploading, handleImageRemove}: ImageUploadAreaProps) {
    const [dragActive, setDragActive] = useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const processFile = useCallback((file: File) => {
        if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
            alert('Только изображения до 5MB');
            return;
        }

        const preview = URL.createObjectURL(file);
        onImageChange({file, preview});
    }, [onImageChange]);

    const handleClick = () => !disabled && inputRef.current?.click();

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
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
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
                    borderColor: dragActive ? 'primary.light' : 'primary.main',
                    color: 'primary.main',
                    borderRadius: 2,
                    p: 4,
                    textAlign: 'center',
                    cursor: disabled ? 'default' : 'pointer',
                    bgcolor: dragActive ? 'action.hover' : 'background.paper',
                    transition: 'all 0.2s',
                    position: 'relative',
                    overflow: 'hidden',
                    height: {xs: 200, md: 300},
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: disabled ? 0.7 : 1,
                    '&:hover': {
                        bgcolor: 'action.hover',
                        borderColor: 'primary.light'
                    }
                }}
            >
                {image ? (
                    <>
                        <Box
                            component="img"
                            src={image.preview}
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: 1,
                                opacity: uploading ? 0.3 : 1
                            }}
                        />

                        {uploading && (
                            <Skeleton
                                variant="rectangular"
                                sx={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    zIndex: 1
                                }}
                                animation="wave"
                            />
                        )}

                        <IconButton
                            onClick={(e) => {
                                e.stopPropagation();
                                handleImageRemove();
                            }}
                            sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
                                bgcolor: 'rgba(0,0,0,0.7)',
                                color: 'white',
                                '&:hover': {bgcolor: 'rgba(0,0,0,0.9)'}
                            }}
                        >
                            <CloseIcon/>
                        </IconButton>

                        {uploading && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: 16,
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    zIndex: 2,
                                    bgcolor: 'rgba(0,0,0,0.8)',
                                    color: 'white',
                                    px: 2,
                                    py: 0.5,
                                    borderRadius: 1
                                }}
                            >
                                <Typography variant="caption">Загружается...</Typography>
                            </Box>
                        )}
                    </>
                ) : (
                    <>
                        <ImageIcon sx={{fontSize: 48, color: 'grey.400', mb: 1}}/>
                        <Typography variant="h6" color="text.secondary">
                            {dragActive ? 'Отпустите изображение' : 'Перетащите изображение сюда'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            или кликните для выбора (до 5MB)
                        </Typography>
                    </>
                )}
            </Box>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{display: 'none'}}
            />
        </>
    );
}
