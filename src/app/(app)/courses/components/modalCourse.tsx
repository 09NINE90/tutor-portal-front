import CreateCourseModalContent from "@/app/(app)/courses/components/createCourseModalContent";
import Modal from "@/components/Modal";
import React from "react";

interface ModalCourseProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    refreshCourses: () => void;  // добавьте интерфейс
}

export default function ModalCourse({
                                        open,
                                        setOpen,
                                        refreshCourses
                                    }: ModalCourseProps) {
    return (
        <Modal open={open}
               width={{
                   xs: '95vw',
                   sm: 500,
                   md: 700,
                   lg: 900
               }}
               height={{
                   xs: '75vh',
                   sm: 450,
                   md: 600,
                   lg: 700
               }}
               onClose={() => setOpen(false)}
               title="Создать курс">
            <CreateCourseModalContent
                onClose={() => setOpen(false)}
                onSuccess={refreshCourses}
            />
        </Modal>
    )
}