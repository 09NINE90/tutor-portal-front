'use client';

import Modal from '@/components/Modal';
import React from 'react';
import CreateTaskModalContent from "@/app/(app)/course/[courseId]/components/modals/CreateTaskModalContent";

interface CreateTaskModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    courseId: string | undefined | null;
    refreshTasks: () => void;
}

const CreateTaskModal = ({
                             open,
                             setOpen,
                             courseId,
                             refreshTasks,
                         }: CreateTaskModalProps) => {
    if (!courseId) return null;

    return (
        <Modal
            open={open}
            width={{xs: '95vw', sm: 500, md: 700, lg: 900}}
            height={{xs: '95vh', sm: 830}}
            onClose={() => setOpen(false)}
            title="Новое задание"
        >
            <CreateTaskModalContent
                courseId={courseId}
                onClose={() => setOpen(false)}
                onSuccess={refreshTasks}
            />
        </Modal>
    );
}

export default CreateTaskModal;
