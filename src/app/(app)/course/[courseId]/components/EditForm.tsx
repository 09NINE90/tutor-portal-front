import { Box, CardContent, TextField, Button } from "@mui/material";
import React from "react";
import { COURSE_DESC_LIMIT, COURSE_NAME_LIMIT } from "@/constants";

interface EditFormProps {
    courseName: string;
    courseDescription: string;
    loading: boolean;
    onNameChange: (value: string) => void;
    onDescriptionChange: (value: string) => void;
    onCancel: () => void;
    onSubmit: () => void;
}

export const EditForm: React.FC<EditFormProps> = ({
                                                      courseName,
                                                      courseDescription,
                                                      loading,
                                                      onNameChange,
                                                      onDescriptionChange,
                                                      onCancel,
                                                      onSubmit
                                                  }) => {
    return (
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <TextField
                label="Название курса"
                fullWidth
                required
                value={courseName}
                onChange={(e) => onNameChange(e.target.value)}
                helperText={`${courseName.length}/${COURSE_NAME_LIMIT} символов`}
                sx={{ mb: 3 }}
                disabled={loading}
            />

            <TextField
                label="Описание курса"
                multiline
                rows={6}
                fullWidth
                required
                value={courseDescription}
                onChange={(e) => onDescriptionChange(e.target.value)}
                helperText={`${courseDescription.length}/${COURSE_DESC_LIMIT} символов`}
                placeholder="Расскажите о вашем курсе подробнее..."
                disabled={loading}
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                <Button
                    variant="outlined"
                    onClick={onCancel}
                    disabled={loading}
                    fullWidth
                >
                    Отмена
                </Button>
                <Button
                    variant="contained"
                    onClick={onSubmit}
                    disabled={loading || !courseName.trim() || !courseDescription.trim()}
                    fullWidth
                >
                    {loading ? 'Сохранение...' : 'Сохранить'}
                </Button>
            </Box>
        </CardContent>
    );
};