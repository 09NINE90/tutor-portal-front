import {Box, Button, TextField} from "@mui/material";
import React, {useState} from "react";
import {useRouter} from "next/navigation";
import {coursesApi} from "@/app/lib/apiClient";

interface CreateCourseModalContentProps {
    onClose: () => void;
    onSuccess?: () => void;
}

export default function CreateCourseModalContent({
                                                     onClose,
                                                     onSuccess
                                                 }: CreateCourseModalContentProps
) {
    const [imageUrl, setImageUrl] = React.useState<string>("");
    const [courseName, setCourseName] = React.useState<string>("");
    const [courseDescription, setCourseDescription] = React.useState<string>("");
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = useState<any>(null);
    const router = useRouter();

    const handleSubmit = async () => {
        if (!courseName.trim() || !courseDescription.trim()) return;

        setLoading(true);
        setError(null);
        try {
            await coursesApi.post('/create', {
                title: courseName,
                description: courseDescription,
                imageUrl: imageUrl || null
            });

            onSuccess?.(); // обновить список курсов
            onClose();     // закрыть модалку
            router.refresh(); // пересобрать страницу для обновления данных
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    if (error) {
        throw error;
    }

    return (
        <Box display="flex" flexDirection="column" gap={1} height={'100%'}>
            <TextField
                label="Ссылка на изображение"
                type="text"
                fullWidth
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
            />
            <TextField
                label="Название курса"
                type="text"
                fullWidth
                required
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
            />
            <TextField
                label="Описание курса"
                multiline
                rows={4}
                maxRows={8}
                fullWidth
                required
                value={courseDescription}
                onChange={(e) => setCourseDescription(e.target.value)}
                placeholder="Расскажите о вашем курсе подробнее..."
                variant="outlined"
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
                sx={{ mt: 'auto' }}
            >
                {loading ? 'Создается...' : 'Создать курс'}
            </Button>
        </Box>
    )
}
