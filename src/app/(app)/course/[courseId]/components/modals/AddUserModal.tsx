import Modal from "@/components/Modal";
import React from "react";
import AddUserModalContent from "@/app/(app)/course/[courseId]/components/modals/AddUserModalContent";

interface AddUserModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    onSuccess: () => void;
    courseId: string;
}

const AddUserModal = ({
                          open,
                          setOpen,
                          courseId,
                          onSuccess
                      }: AddUserModalProps) => {
    return (
        <Modal
            open={open}
            width={{xs: '95vw', sm: 500, md: 700}}
            height={530}
            onClose={() => setOpen(false)}
            title="Пригласить ученика"
        >
            <AddUserModalContent
                onClose={() => setOpen(false)}
                onSuccess={onSuccess}
                courseId={courseId}
            />
        </Modal>
    );
}

export default AddUserModal;