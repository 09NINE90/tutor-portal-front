import {Alert, Button, Card, CardContent, Divider, TextField, Typography} from "@mui/material";
import { FileUploadArea } from "../../../components/FileUploadArea";
import ConfirmForm from "@/components/utils/ConfirmForm";
import {useState} from "react";
import {emptyTaskAnswer, type TaskAnswer} from "@/types/task.interface";
import {taskSubmissionApi} from "@/app/api/apiClient";
import {normalizeApiError} from "@/utils/normalizeApiError";

interface SubmitTaskProps {
    taskId: string;
    courseId: string;
    onSuccess: () => void;
}

const SubmitTask = ({taskId, courseId, onSuccess}: SubmitTaskProps) => {
    const [open, setOpen] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [form, setForm] = useState<TaskAnswer>(emptyTaskAnswer);

    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleFileRemove = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmitTask = async () => {
        try {
            setLoading(true);
            setError(null);

            const formData = new FormData();
            formData.append('textAnswer', form.textAnswer);

            files.forEach(file => {
                formData.append('files', file);
            });

            await taskSubmissionApi.post(
                `/courses/${courseId}/tasks/${taskId}`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            setOpen(false);
            setForm(emptyTaskAnswer);
            onSuccess()
        } catch (e) {
            setError(normalizeApiError(e));
        } finally {
            setLoading(false);
            setOpen(false);
        }
    }

    return (
        <Card elevation={0}>
            <CardContent sx={{
                display: 'flex',
                flexDirection: 'column',
                p: {xs: 3, md: 4},
                gap: 3
            }}>
                <Typography variant="h3" color="textPrimary">
                    Отправить ответ
                </Typography>

                <Divider sx={{my: 1}}/>
                {error && (
                    <Alert severity="error" onClose={() => setError(null)}>
                        {error.message}
                    </Alert>
                )}

                <TextField
                    label="Ответ"
                    multiline
                    rows={4}
                    fullWidth
                    required
                    value={form.textAnswer}
                    onChange={(e) => setForm({...form, textAnswer: e.target.value})}
                    disabled={loading}
                    placeholder="Опишите решение задания подробно..."
                />

                <FileUploadArea
                    files={files}
                    onFilesChange={(newFiles) => setFiles(prev => [...prev, ...newFiles])}
                    onRemoveFile={handleFileRemove}
                    maxFiles={5}
                    disabled={loading}
                />

                <Button
                    variant="contained"
                    disabled={loading}
                    onClick={() => setOpen(true)}
                    sx={{
                        width: {xs: '100%', md: 'fit-content'},
                        px: 5,
                    }}
                >
                    Сдать
                </Button>
            </CardContent>
            <ConfirmForm
                open={open}
                setOpen={setOpen}
                onSuccess={handleSubmitTask}
                title='Отправить на проверку?'
                loading={loading}
            />
        </Card>
    )
}

export default SubmitTask;