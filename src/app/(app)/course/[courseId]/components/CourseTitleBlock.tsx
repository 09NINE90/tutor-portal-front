'use client'

import {
    Card, Box, Tooltip
} from "@mui/material";
import React, {useState} from "react";
import type {ICourse} from "@/types/course.interface";
import {getPermissions} from "@/app/api/apiFactory";
import CloseIcon from "@mui/icons-material/Close";
import {ImageUploadArea} from "@/app/(app)/course/[courseId]/components/ImageUploadArea";
import {EditForm} from "@/app/(app)/course/[courseId]/components/EditForm";
import {useCourseEditor} from "@/app/(app)/course/[courseId]/hooks/useCourseEditor";
import CourseViewMode from "@/app/(app)/course/[courseId]/components/CourseViewMode";

interface Props {
    isMobile: boolean;
    course: ICourse;
    onCourseUpdate?: (updatedCourse: ICourse) => void;
}

const CourseTitleBlock = ({isMobile, course, onCourseUpdate}: Props) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [editing, setEditing] = useState(false);

    const {
        displayImageUrl,
        displayTitle,
        displayDescription,
        courseName,
        courseDescription,
        editImageUrl,
        loading,
        isImageUploading,
        setCourseName,
        setCourseDescription,
        setUploadedImage,
        handleImageRemove,
        resetForm,
        handleSubmit
    } = useCourseEditor(course, onCourseUpdate);

    const canUpdateCourse = getPermissions().includes('COURSE_UPDATE_OWN');

    const handleEditing = () => {
        if (editing) {
            setEditing(false);
            setTimeout(() => {
                resetForm();
            }, 300);
        } else {
            setTimeout(() => {
                setEditing(true);
            }, 300);
        }
    };

    const onImageChange = (image: { file: File; preview: string } | null) => {
        setUploadedImage(image);
    };

    const handleSave = async () => {
        const result = await handleSubmit();
        if (result) {
            setEditing(false);
            setTimeout(() => {
            }, 300);
        }
    };

    return (
        <Card elevation={0} sx={{overflow: 'hidden'}}>
            {editing ? (
                <Box sx={{position: 'relative'}}>
                    <Tooltip title="Отмена">
                        <Box
                            onClick={handleEditing}
                            sx={{
                                position: 'absolute',
                                top: 20,
                                right: 20,
                                zIndex: 10,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease-in-out',
                                bgcolor: 'background.paper',
                                width: 40,
                                height: 40,
                                borderRadius: 40,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                '&:hover': {
                                    scale: 1.1,
                                    bgcolor: 'action.hover',
                                }
                            }}
                        >
                            <CloseIcon sx={{color: 'text.primary'}}/>
                        </Box>
                    </Tooltip>

                    <ImageUploadArea
                        imageUrl={editImageUrl}
                        onImageChange={onImageChange}
                        onImageRemove={handleImageRemove}
                        loading={isImageUploading}
                        disabled={loading}
                    />

                    <EditForm
                        courseName={courseName}
                        courseDescription={courseDescription}
                        loading={loading}
                        onNameChange={setCourseName}
                        onDescriptionChange={setCourseDescription}
                        onCancel={handleEditing}
                        onSubmit={handleSave}
                    />
                </Box>
            ) : (
                <CourseViewMode
                    isMobile={isMobile}
                    displayImageUrl={displayImageUrl}
                    displayTitle={displayTitle}
                    displayDescription={displayDescription}
                    imageLoaded={imageLoaded}
                    canUpdateCourse={canUpdateCourse}
                    onEditClick={handleEditing}
                    onImageLoad={() => setImageLoaded(true)}
                />
            )}
        </Card>
    );
};

export default CourseTitleBlock;