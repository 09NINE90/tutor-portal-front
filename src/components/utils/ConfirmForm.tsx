import Modal from "@/components/Modal";
import React from "react";
import {Box, Button} from "@mui/material";

interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
    onSuccess: () => void;
    title: string;
    loading: boolean;
}

const ConfirmForm = ({
                         open,
                         setOpen,
                         onSuccess,
                         title = "Подтвердить действие?",
                         loading
                     }: Props) => {
    return (
        <Modal
            open={open}
            size="sm"
            height='auto'
            onClose={() => setOpen(false)}
            title={title}
            disableBackdropClick={loading}
            disableEscapeKeyDown={loading}
        >
            <Box display="flex" flexDirection="row" gap={2}>
                <Button
                    fullWidth
                    variant="outlined"
                    disabled={loading}
                    onClick={() => setOpen(false)}
                >
                    Отмена
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    disabled={loading}
                    onClick={onSuccess}
                >
                    Да
                </Button>
            </Box>
        </Modal>
    )
};

export default ConfirmForm;